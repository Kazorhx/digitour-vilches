import { Component, AfterViewInit, OnInit, inject, signal, ChangeDetectorRef, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import DataTable from 'datatables.net-bs5';
import DataTablesCore from 'datatables.net';

import { EventosService } from './services/eventos.service';
import { EventoModel } from './models/eventos.model';
import { Auth } from '../../../core/services/auth';
import { EventosMapper } from './mappers/eventos.mapper';
import { SociosService } from '../../socios/services/socios-services';

declare var Swal: any;

@Component({
  selector: 'app-eventos-negocio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './eventos-negocio.html',
  styleUrl: './eventos-negocio.css'
})
export class EventosNegocioComponent implements OnInit, AfterViewInit {
  
  private eventosService = inject(EventosService);
  private auth = inject(Auth);
  private sociosService = inject(SociosService);
  private cdr = inject(ChangeDetectorRef);
  
  public listaEventos = signal<EventoModel[]>([]);
  public mostrarTablaEventos = signal<boolean>(true);
  public eventoSeleccionado: EventoModel | null = null;
  public isCupoIlimitado: boolean = false;
  private idNegocio: number = 1;
  private dataTableInstance: any = null;

  // Collaboration picklist properties
  public otrosSocios = signal<any[]>([]);
  public esColaboracion: boolean = false;
  public colaboradoresSeleccionadosIds: number[] = [];

  public alertMessage = signal<{ text: string; type: 'success' | 'danger' | 'warning' | 'info'; icon: string } | null>(null);

  formatFechaSpanish(dateInput: any): string {
    if (!dateInput) return '';
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return '';

    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const dia = String(d.getDate()).padStart(2, '0');
    const mes = meses[d.getMonth()];
    const anio = d.getFullYear();
    const horas = String(d.getHours()).padStart(2, '0');
    const mins = String(d.getMinutes()).padStart(2, '0');

    return `${dia} ${mes} ${anio}, ${horas}:${mins}`;
  }

  mostrarAlerta(text: string, type: 'success' | 'danger' | 'warning' | 'info' = 'success'): void {
    const icons = {
      success: 'ri-checkbox-circle-fill',
      danger: 'ri-error-warning-fill',
      warning: 'ri-alert-fill',
      info: 'ri-information-fill'
    };
    this.alertMessage.set({
      text,
      type,
      icon: icons[type] || icons.info
    });
    setTimeout(() => {
      this.alertMessage.set(null);
    }, 6000);
  }

  // Signals for registered assistants datatable
  public asistentesColumnas = signal<any[]>([]);
  public asistentesFilas = signal<any[]>([]);
  public cargandoAsistentes = signal<boolean>(false);
  public mostrarTablaAsistentes = signal<boolean>(false);
  public eventoAsistentesSeleccionado = signal<EventoModel | null>(null);
  private dataTableAsistentesInstance: any = null;

  // Signals for sharing event modal
  public eventoCompartir = signal<EventoModel | null>(null);
  public urlCompartir = signal<string>('');
  public copiadoExito = signal<boolean>(false);

  abrirModalCompartir(evento: EventoModel): void {
    this.eventoCompartir.set(evento);
    const baseUrl = window.location.origin;
    const path = `/vilches/organizacion/negocio/${this.idNegocio}/evento/${evento.id}`;
    this.urlCompartir.set(`${baseUrl}${path}`);
    this.copiadoExito.set(false);

    const modalEl = document.getElementById('modalCompartirEvento');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  copiarEnlace(): void {
    if (!this.urlCompartir()) return;
    navigator.clipboard.writeText(this.urlCompartir()).then(() => {
      this.copiadoExito.set(true);
      setTimeout(() => this.copiadoExito.set(false), 3000);
    }).catch(err => {
      console.error('Error al copiar al portapapeles:', err);
    });
  }

  compartirWhatsApp(): void {
    const title = this.eventoCompartir()?.titulo || 'Evento';
    const texto = encodeURIComponent(`¡Te invito a inscribirte en este evento en Vilches!\n${title}\n👉 `);
    const url = encodeURIComponent(this.urlCompartir());
    window.open(`https://api.whatsapp.com/send?text=${texto}${url}`, '_blank');
  }

  compartirFacebook(): void {
    const url = encodeURIComponent(this.urlCompartir());
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  }

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.idNegocio = user?.business?.id || user?.business_id || 1;
    this.cargarEventos();
    this.cargarOtrosSocios();
  }

  cargarOtrosSocios(): void {
    this.sociosService.getSocios().subscribe({
      next: (response) => {
        // filter out current business from collaborators list
        this.otrosSocios.set((response.data || []).filter((s: any) => s.id !== this.idNegocio));
      },
      error: (err) => console.error('Error al cargar otros socios:', err)
    });
  }

  cargarEventos(): void {
    if (this.dataTableInstance) {
      try { this.dataTableInstance.destroy(); } catch (e) {}
      this.dataTableInstance = null;
    }
    if (DataTablesCore.isDataTable('#datatable')) {
      try { (DataTablesCore as any).DataTable('#datatable').destroy(); } catch (e) {}
    }
    this.mostrarTablaEventos.set(false);

    this.eventosService.getEventos(this.idNegocio).subscribe({
      next: (response: any) => {
        console.log('📋 Eventos cargados del backend:', response.data);
        const eventos = response.data || [];
        this.listaEventos.set(eventos);
        this.mostrarTablaEventos.set(true);
        this.cdr.detectChanges();

        setTimeout(() => {
          if (DataTablesCore.isDataTable('#datatable')) {
            try { (DataTablesCore as any).DataTable('#datatable').destroy(); } catch (e) {}
          }
          const tableEl = document.querySelector('#datatable');
          if (tableEl && this.listaEventos().length > 0) {
            try {
              this.dataTableInstance = this.initTable('#datatable', 4);
            } catch (err) {
              console.error('Error al inicializar DataTables de eventos:', err);
            }
          }
        }, 100);
      },
      error: (err: any) => {
        console.error('Error al cargar eventos', err);
        this.mostrarTablaEventos.set(true);
      }
    });
  }

  ngAfterViewInit(): void {
    // Left empty or for future hook since tables are initialized dynamically
  }

  initTable(selector: string, noFilterColIndex: number): any {
    const dt = new DataTable(selector, {
      orderCellsTop: true,
      paging: true,
      searching: true,
      ordering: true,
      pageLength: 5,
      lengthMenu: [
        [5, 10, 25, 50, -1],
        [5, 10, 25, 50, "Todos"]
      ],
      columnDefs: noFilterColIndex !== undefined && noFilterColIndex >= 0 ? [
        {
          targets: noFilterColIndex,
          orderable: false
        }
      ] : [],
      language: {
        search: "Buscar:",
        lengthMenu: "Mostrar _MENU_ registros",
        info: "Mostrando _START_ a _END_ de _TOTAL_",
        paginate: {
          next: "Siguiente",
          previous: "Anterior"
        }
      },
      initComplete: function (this: any) {
        const api = this.api();
        api.columns().every(function (this: any, index: number) {
          let column = this;
          let header = api.table().header();
          let secondRow = header.querySelector('.filter-row');
          if (!secondRow) return;
          
          let cell = secondRow.children[index];
          let input = cell.querySelector('input');
          if (input) {
            input.addEventListener('click', (e: Event) => e.stopPropagation());
            input.addEventListener('mousedown', (e: Event) => e.stopPropagation());
            input.addEventListener('keyup', () => {
              column.search(input.value).draw();
            });
          }
        });
        
        if (selector !== '#datatable') {
          const tableEl = document.querySelector(selector);
          if (tableEl) {
            const parentCollapse = tableEl.closest('.collapse');
            if (parentCollapse) {
              parentCollapse.addEventListener('shown.bs.collapse', () => {
                api.columns.adjust();
              });
            }
          }
        }
      }
    });
    return dt;
  }

  public eventoEditando: EventoModel | null = null;

  abrirModalCrear(): void {
    this.eventoEditando = null;
    this.isCupoIlimitado = false;
    this.esColaboracion = false;
    this.colaboradoresSeleccionadosIds = [];
    const form = document.getElementById('formEvento') as HTMLFormElement;
    if (form) {
      form.reset();
      form.classList.remove('was-validated');
    }
    const modalTitle = document.getElementById('modalEventoTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="ri-calendar-add-line me-2"></i>Crear Evento';
    
    const modalEl = document.getElementById('modalEvento');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  abrirModalEditar(evento: EventoModel): void {
    this.eventosService.getEventoDetail(this.idNegocio, evento.id).subscribe({
      next: (response) => {
        const detail = response.data;
        this.eventoEditando = detail;

        this.isCupoIlimitado = detail.capacity === null || detail.capacity === undefined;
        this.esColaboracion = !!detail.colaboradorIds?.length || !!detail.colaboradorId;
        this.colaboradoresSeleccionadosIds = detail.colaboradorIds || (detail.colaboradorId ? [detail.colaboradorId] : []);

        const titulo = document.getElementById('eventoTituloInput') as HTMLInputElement;
        const eslogan = document.getElementById('eventoEsloganInput') as HTMLInputElement;
        if (eslogan) eslogan.value = detail.encabezado || '';

        const direccion = document.getElementById('eventoDireccionInput') as HTMLInputElement;
        if (direccion) direccion.value = detail.texto2 || '';
        const fecha = document.getElementById('eventoFechaInput') as HTMLInputElement;
        const hora = document.getElementById('eventoHoraInput') as HTMLInputElement;
        const descripcion = document.getElementById('eventoDescripcionInput') as HTMLTextAreaElement;
        const cupo = document.getElementById('eventoCupoInput') as HTMLInputElement;
        const puntos = document.getElementById('eventoPuntosInput') as HTMLInputElement;
        
        if (titulo) titulo.value = detail.titulo;
        if (descripcion) descripcion.value = detail.texto1;
        if (cupo) {
          cupo.value = detail.capacity !== null && detail.capacity !== undefined ? String(detail.capacity) : '';
        }
        if (puntos) {
          puntos.value = detail.reward_points !== undefined ? String(detail.reward_points) : '0';
        }
        
        if (fecha && detail.fechaHoraEvento) {
          const d = detail.fechaHoraEvento;
          fecha.value = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
          hora.value = `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
        }

        const modalTitle = document.getElementById('modalEventoTitle');
        if (modalTitle) modalTitle.innerHTML = '<i class="ri-edit-line me-2"></i>Editar Evento';

        const modalEl = document.getElementById('modalEvento');
        if (modalEl) {
          const modal = new (window as any).bootstrap.Modal(modalEl);
          modal.show();
        }
      },
      error: (err) => {
        console.error('Error al obtener detalle del evento:', err);
      }
    });
  }

  addCodigoModal(): void {
    const container = document.getElementById('codigosListaModal');
    if (container) {
      const div = document.createElement('div');
      div.className = 'input-group mb-2';
      div.innerHTML = `<input class="form-control" placeholder="Código turista Ej: VLT-00123"><button class="btn btn-outline-danger" onclick="this.parentElement.remove()"><i class="ri-delete-bin-line"></i></button>`;
      container.appendChild(div);
    }
  }

  verDetalleEvento(evento: EventoModel): void {
    this.eventosService.getEventoDetail(this.idNegocio, evento.id).subscribe({
      next: (response) => {
        this.eventoSeleccionado = response.data;
        const modalEl = document.getElementById('modalDetalleEvento');
        if (modalEl) {
          const modal = new (window as any).bootstrap.Modal(modalEl);
          modal.show();
        }
      },
      error: (err) => {
        console.error('Error al obtener detalle del evento:', err);
      }
    });
  }

  toggleAsistentes(evento: EventoModel): void {
    const collapseEl = document.getElementById('collapseAsistentes');
    if (!collapseEl) return;
    
    const bootstrap = (window as any).bootstrap;
    let collapseInstance = bootstrap.Collapse.getInstance(collapseEl);
    if (!collapseInstance) {
      collapseInstance = new bootstrap.Collapse(collapseEl, { toggle: false });
    }

    if (this.eventoAsistentesSeleccionado()?.id === evento.id) {
      this.cerrarAsistentes();
      return;
    }

    if (this.dataTableAsistentesInstance) {
      try { this.dataTableAsistentesInstance.destroy(); } catch (e) {}
      this.dataTableAsistentesInstance = null;
    }

    this.mostrarTablaAsistentes.set(false);
    this.eventoAsistentesSeleccionado.set(evento);
    this.asistentesColumnas.set([]);
    this.asistentesFilas.set([]);
    this.cargandoAsistentes.set(true);
    
    // Show collapse
    collapseInstance.show();

    this.eventosService.getRegisteredTourists(this.idNegocio, evento.id).subscribe({
      next: (response: any) => {
        console.log('📋 Asistentes cargados:', response);
        const data = response?.data || response;
        let columns = data?.columns || [];
        let rows = data?.rows || [];
        
        // Robustez: si es un arreglo simple o no tiene columnas definidas, creamos columnas y normalizamos las filas
        if (columns.length === 0) {
          const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : (data ? [data] : []));
          columns = [
            { key: 'tourist_code', label: 'Código Turista' },
            { key: 'name', label: 'Nombre' },
            { key: 'email', label: 'Correo' }
          ];
          rows = list.map((item: any) => ({
            ...item,
            tourist_code: item.tourist_code || item.code || item.codigo || '',
            name: item.name || item.nickname || item.full_name || 'Turista Registrado',
            email: item.email || item.correo || ''
          }));
        }
        
        if (this.dataTableAsistentesInstance) {
          try { this.dataTableAsistentesInstance.destroy(); } catch (e) {}
          this.dataTableAsistentesInstance = null;
        }
        if (DataTablesCore.isDataTable('#tablaAsistentesDinamica')) {
          try { (DataTablesCore as any).DataTable('#tablaAsistentesDinamica').destroy(); } catch (e) {}
        }

        this.asistentesColumnas.set(columns);
        this.asistentesFilas.set(rows);
        this.cargandoAsistentes.set(false);
        this.mostrarTablaAsistentes.set(rows.length > 0);
        this.cdr.detectChanges();

        if (rows.length > 0) {
          setTimeout(() => {
            if (DataTablesCore.isDataTable('#tablaAsistentesDinamica')) {
              try { (DataTablesCore as any).DataTable('#tablaAsistentesDinamica').destroy(); } catch (e) {}
            }
            const tableEl = document.querySelector('#tablaAsistentesDinamica');
            if (tableEl) {
              this.dataTableAsistentesInstance = this.initTable('#tablaAsistentesDinamica', -1);
            }
          }, 150);
        }
      },
      error: (err: any) => {
        console.error('Error al cargar asistentes:', err);
        this.cargandoAsistentes.set(false);
        this.mostrarTablaAsistentes.set(false);
        this.mostrarAlerta('No se pudieron obtener los inscritos del evento.', 'danger');
      }
    });
  }

  cerrarAsistentes(): void {
    if (this.dataTableAsistentesInstance) {
      try { this.dataTableAsistentesInstance.destroy(); } catch (e) {}
      this.dataTableAsistentesInstance = null;
    }
    const collapseEl = document.getElementById('collapseAsistentes');
    if (collapseEl) {
      const bootstrap = (window as any).bootstrap;
      const collapseInstance = bootstrap.Collapse.getInstance(collapseEl);
      if (collapseInstance) {
        collapseInstance.hide();
      }
    }
    this.mostrarTablaAsistentes.set(false);
    this.eventoAsistentesSeleccionado.set(null);
    this.asistentesFilas.set([]);
    this.asistentesColumnas.set([]);
    this.cdr.detectChanges();
  }

  isColaboradorSelected(id: any): boolean {
    return this.colaboradoresSeleccionadosIds.map(Number).includes(Number(id));
  }

  toggleColaborador(id: any): void {
    const numericId = Number(id);
    const idx = this.colaboradoresSeleccionadosIds.map(Number).indexOf(numericId);
    if (idx > -1) {
      this.colaboradoresSeleccionadosIds = this.colaboradoresSeleccionadosIds.filter(x => Number(x) !== numericId);
    } else {
      this.colaboradoresSeleccionadosIds = [...this.colaboradoresSeleccionadosIds, numericId];
    }
  }

  addColaborador(event: Event): void {
    const selectEl = event.target as HTMLSelectElement;
    const val = Number(selectEl.value);
    if (!val || isNaN(val)) return;

    if (!this.colaboradoresSeleccionadosIds.map(Number).includes(val)) {
      this.colaboradoresSeleccionadosIds = [...this.colaboradoresSeleccionadosIds, val];
    }
    selectEl.value = 'null';
  }

  removeColaborador(id: any): void {
    const numericId = Number(id);
    this.colaboradoresSeleccionadosIds = this.colaboradoresSeleccionadosIds.filter(x => Number(x) !== numericId);
  }

  getSocioNameById(id: any): string {
    const socio = this.otrosSocios().find(s => Number(s.id) === Number(id));
    return socio ? socio.business_name : '';
  }

  guardarEvento(
    titulo: HTMLInputElement,
    direccion: HTMLInputElement,
    fecha: HTMLInputElement,
    hora: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    cupo: HTMLInputElement,
    puntos: HTMLInputElement,
    imagen: HTMLInputElement,
    eslogan?: HTMLInputElement
  ): void {
    // Validar campos requeridos
    const form = titulo.closest('form');
    if (form) {
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
    }

    const slug = titulo.value.trim().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');

    const capacityVal = this.isCupoIlimitado ? null : (cupo.value ? Number(cupo.value) : null);
    const pointsVal = puntos.value ? Number(puntos.value) : 0;
    const esloganVal = eslogan ? eslogan.value.trim() : '';

    const firstColabId = this.esColaboracion && this.colaboradoresSeleccionadosIds.length ? this.colaboradoresSeleccionadosIds[0] : null;

    const modelData: Partial<EventoModel> = {
      titulo: titulo.value.trim(),
      encabezado: esloganVal || this.eventoEditando?.encabezado || titulo.value.trim(),
      texto1: descripcion.value.trim(),
      texto2: direccion.value.trim() || undefined,
      texto3: `Puntos: ${pointsVal}`,
      slug: slug,
      fechaHoraEvento: new Date(`${fecha.value}T${hora.value}:00`),
      capacity: capacityVal,
      reward_points: pointsVal,
      colaboradorId: firstColabId,
      colaboradorIds: this.esColaboracion ? this.colaboradoresSeleccionadosIds : []
    };

    if (this.eventoEditando) {
      // MODO EDICIÓN
      this.eventosService.updateEvento(this.idNegocio, this.eventoEditando.id, modelData).subscribe({
        next: (response) => {
          console.log('✅ Evento actualizado exitosamente:', response);
          
          // Si hay imagen nueva, actualizarla también
          if (imagen.files && imagen.files[0]) {
            this.eventosService.updateImagenEvento(this.idNegocio, this.eventoEditando!.id, imagen.files[0]).subscribe({
              next: () => {
                console.log('✅ Imagen actualizada exitosamente');
                this.finalizarGuardado(titulo, direccion, fecha, hora, descripcion, cupo, puntos, imagen, 'Evento actualizado exitosamente.');
              },
              error: (err) => {
                console.error('Error al actualizar imagen:', err);
                this.finalizarGuardado(titulo, direccion, fecha, hora, descripcion, cupo, puntos, imagen, 'Evento actualizado pero hubo un problema con la imagen.');
              }
            });
          } else {
            this.finalizarGuardado(titulo, direccion, fecha, hora, descripcion, cupo, puntos, imagen, 'Evento actualizado exitosamente.');
          }
        },
        error: (err) => {
          console.error('❌ Error al actualizar evento:', err);
          console.log('📋 Detalle completo del error backend:', JSON.stringify(err.error, null, 2));
          let errorMsg = 'No se pudo actualizar el evento.';
          if (err.error) {
            const rawErrors = err.error.errors || err.error.data;
            if (rawErrors && typeof rawErrors === 'object') {
              const details = Object.entries(rawErrors)
                .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`)
                .join('\n');
              if (details) errorMsg = details;
            } else if (err.error.message) {
              errorMsg = err.error.message;
            }
          }
          this.mostrarAlerta(errorMsg, 'danger');
        }
      });
    } else {
      // MODO CREACIÓN
      const requestPayload = EventosMapper.FromModelToRequest(modelData);
      const formData = new FormData();
      formData.append('title', requestPayload.title);
      if (esloganVal && esloganVal.trim() !== '') {
        formData.append('header', esloganVal.trim());
      }
      formData.append('text_1', requestPayload.text_1);
      if (requestPayload.text_2) formData.append('text_2', requestPayload.text_2);
      if (requestPayload.text_3) formData.append('text_3', requestPayload.text_3);
      formData.append('slug', requestPayload.slug);
      formData.append('event_datetime', requestPayload.event_datetime);
      formData.append('reward_points', String(requestPayload.reward_points));
      if (capacityVal !== null) {
        formData.append('capacity', String(capacityVal));
      }

      // Send collaborator business ids if selected
      if (this.esColaboracion && this.colaboradoresSeleccionadosIds.length) {
        formData.append('collaborator_business_id', String(this.colaboradoresSeleccionadosIds[0]));
        formData.append('collaborators', JSON.stringify(this.colaboradoresSeleccionadosIds));
      }

      if (imagen.files && imagen.files[0]) {
        formData.append('main_image', imagen.files[0]);
      }

      this.eventosService.createEvento(this.idNegocio, formData).subscribe({
        next: (response) => {
          console.log('✅ Evento creado exitosamente:', response);
          this.finalizarGuardado(titulo, direccion, fecha, hora, descripcion, cupo, puntos, imagen, 'Evento creado con éxito.');
        },
        error: (err) => {
          console.error('❌ Error al crear evento:', err);
          let errorMsg = 'No se pudo crear el evento.';
          if (err.error) {
            if (typeof err.error.message === 'string') {
              errorMsg = err.error.message;
            }
            if (err.error.data && typeof err.error.data === 'object') {
              const details = Object.values(err.error.data).flat().join('\n');
              if (details) errorMsg += '\n' + details;
            } else if (err.error.errors && typeof err.error.errors === 'object') {
              const details = Object.values(err.error.errors).flat().join('\n');
              if (details) errorMsg += '\n' + details;
            }
          }
          this.mostrarAlerta(errorMsg, 'danger');
        }
      });
    }
  }

  finalizarGuardado(titulo: any, direccion: any, fecha: any, hora: any, descripcion: any, cupo: any, puntos: any, imagen: any, mensajeExito: string = 'Operación realizada con éxito.') {
    this.cargarEventos();
    const modalEl = document.getElementById('modalEvento');
    if (modalEl) {
      const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
      modal?.hide();
    }
    // Limpiar formulario
    titulo.value = '';
    if (direccion) direccion.value = '';
    fecha.value = '';
    hora.value = '';
    descripcion.value = '';
    cupo.value = '';
    puntos.value = '';
    imagen.value = '';
    this.isCupoIlimitado = false;
    this.esColaboracion = false;
    this.colaboradoresSeleccionadosIds = [];

    this.mostrarAlerta(mensajeExito, 'success');
  }

  confirmarEliminacion(mensaje: string, callback: () => void): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: mensaje,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      customClass: {
        popup: 'rounded-4 border-0 shadow-lg p-4',
        title: 'fw-bold text-dark fs-4 mb-2',
        htmlContainer: 'text-secondary mb-3',
        confirmButton: 'btn btn-danger px-4 py-2 rounded-3 me-2 fw-semibold shadow-sm',
        cancelButton: 'btn btn-light px-4 py-2 rounded-3 fw-semibold border'
      },
      buttonsStyling: false
    }).then((result: any) => {
      if (result.isConfirmed) {
        callback();
      }
    });
  }

  eliminarEvento(id: number): void {
    this.confirmarEliminacion('Esta acción eliminará el evento seleccionado y no se podrá deshacer.', () => {
      this.eventosService.deleteEvento(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Evento eliminado');
          this.cargarEventos();
          this.mostrarAlerta('Evento eliminado con éxito.', 'success');
        },
        error: (err) => {
          console.error('Error al eliminar evento', err);
          this.mostrarAlerta('Error al eliminar el evento.', 'danger');
        }
      });
    });
  }
}
