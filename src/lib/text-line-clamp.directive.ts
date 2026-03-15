import {
  input,
  Directive,
} from "@angular/core"

@Directive( {

  selector: '[text], [clamp], [buttonName], [buttonColor]',
} )
export class TextLineClampDirective {

  public text = input<string | undefined>( undefined )
  public clamp = input<number>( 2 )

  public buttonName = input<string>( '...More' )
  public buttonColor = input<string>( '#999999' )
}
