import {
  Input,
  Directive,
} from "@angular/core"

@Directive( {

  selector: '[text], [clamp], [buttonName], [buttonColor]',
  standalone: true
} )
export class TextLineClampDirective {

  public onChange: any = () => {}
  public onTouched: any = () => {}

  @Input () public text ? : string
  @Input () public clamp: number = 2

  @Input () public buttonName: string = '...More'
  @Input () public buttonColor: string = '#999999'
}
