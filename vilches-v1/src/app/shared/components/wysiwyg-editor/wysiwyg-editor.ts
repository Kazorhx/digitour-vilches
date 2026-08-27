import {
  Component,
  ElementRef,
  forwardRef,
  Input,
  ViewChild,
  AfterViewInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-wysiwyg-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './wysiwyg-editor.html',
  styleUrl: './wysiwyg-editor.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => WysiwygEditorComponent),
      multi: true
    }
  ]
})
export class WysiwygEditorComponent implements ControlValueAccessor, AfterViewInit {
  @Input() placeholder: string = 'Escribe aquí la descripción enriquecida...';
  @Input() minHeight: string = '180px';
  @Input() maxHeight: string = '450px';

  @ViewChild('editorContent', { static: false }) editorContent!: ElementRef<HTMLDivElement>;

  public innerValue: string = '';
  public activeHeading: string = 'p';
  public disabled: boolean = false;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  ngAfterViewInit(): void {
    if (this.editorContent && this.innerValue) {
      this.editorContent.nativeElement.innerHTML = this.innerValue;
    }
  }

  writeValue(value: any): void {
    this.innerValue = value || '';
    if (this.editorContent && this.editorContent.nativeElement) {
      if (this.editorContent.nativeElement.innerHTML !== this.innerValue) {
        this.editorContent.nativeElement.innerHTML = this.innerValue;
      }
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    if (this.editorContent && this.editorContent.nativeElement) {
      this.editorContent.nativeElement.contentEditable = (!isDisabled).toString();
    }
  }

  onContentInput(): void {
    if (this.editorContent) {
      const html = this.editorContent.nativeElement.innerHTML;
      const clean = (html === '<p><br></p>' || html === '<br>' || html.trim() === '') ? '' : html;
      this.innerValue = clean;
      this.onChange(clean);
      this.onTouched();
    }
  }

  execCmd(command: string, value: string | undefined = undefined, event?: MouseEvent): void {
    if (event) {
      event.preventDefault(); // Evita perder foco en móviles
    }
    if (this.disabled) return;
    document.execCommand(command, false, value);
    this.onContentInput();
    if (this.editorContent) {
      this.editorContent.nativeElement.focus();
    }
  }

  changeHeading(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const tag = select.value;
    this.activeHeading = tag;
    this.execCmd('formatBlock', tag);
  }

  promptLink(event?: MouseEvent): void {
    if (event) {
      event.preventDefault();
    }
    if (this.disabled) return;
    const url = prompt('Ingrese el enlace URL (ej: https://...):', 'https://');
    if (url && url.trim() !== '' && url !== 'https://') {
      this.execCmd('createLink', url.trim());
    }
  }

  isCommandActive(command: string): boolean {
    try {
      return document.queryCommandState(command);
    } catch {
      return false;
    }
  }
}
