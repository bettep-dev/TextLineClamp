import {
  effect,
  inject,
  Component,
  viewChild,
  ElementRef,
  untracked,
  PLATFORM_ID,
  AfterViewInit,
  ChangeDetectorRef,
} from '@angular/core'
import { isPlatformBrowser } from '@angular/common';

import {
  TextLineClampDirective
} from './text-line-clamp.directive'

@Component( {

  selector: 'text-line-clamp',
  templateUrl: './text-line-clamp.html',
  styleUrls: [ './text-line-clamp.scss' ],
} )
export class TextLineClampComponent extends TextLineClampDirective implements AfterViewInit {

  el = viewChild<ElementRef>( 'section' );

  public truncate: string = ''

  private char: Array < string > = []
  private line: number = 0
  private expand: boolean = false
  private context: any

  private platformId = inject( PLATFORM_ID )
  private cdr = inject( ChangeDetectorRef )

  private textEffect = effect( () => {
    this.text()
    this.clamp()
    if ( !isPlatformBrowser( this.platformId ) ) return
    if ( !this.context ) return
    if ( !this.el() ) return
    untracked( () => this.setLine() )
  } )

  ngAfterViewInit(): void {

    if ( !isPlatformBrowser( this.platformId ) ) return

    this.context = document.createElement( 'canvas' ).getContext( '2d' ) !;

    let style = window.getComputedStyle( this.el()!.nativeElement.parentElement )

    this.context.letterSpacing = style.letterSpacing

    this.context.font = `${ style.fontWeight } ${ style.fontSize } ${ style.fontFamily }`

    this.cdr.detectChanges()

    setTimeout( () => this.setLine() )
  }

  /* Set */
  setLine(): void {

    this.char = []

    this.line = 0

    this.expand = false

    this.truncate = ''

    /* Separate line break characters. */
    var char = this.text()?.split( /\n/g ) || []

    let rect: any = this.el()!.nativeElement.getBoundingClientRect()

    let button = this.context.measureText( this.buttonName() )

    while ( char.length ) {

      /* Tree-shaped string slicing */
      this.setSlice( [ char.shift() ! ], rect.width, rect, button )

      if ( ++this.line < this.clamp() ) {

        /* Merge line break characters. */
        if ( char.length ) this.char.push( '\n' )

      } else break
    }

    this.truncate = this.char.join( '' )

    this.cdr.detectChanges()
  }

  setSlice( split: Array < string > , actual: number, rect: any, button: any ): number {

    while ( split.length ) {

      let text = split.shift()

      if ( !text ) continue

      let half = Math.floor( text.length / 2 )

      let measure = this.context.measureText( text )

      /* If it is the last line, add more text and calculate */
      if ( actual < measure.width + ( this.line < this.clamp() - 1 ? 0 : button.width ) ) {

        if ( text.length > 1 ) {
          actual = this.setSlice( [ text.substring( 0, half ), text.substring( half, text.length ) ], actual, rect, button )
          if ( this.line >= this.clamp() ) break
        } else {

          if ( ++this.line < this.clamp() ) {

            actual = rect.width - measure.width

            this.char.push( text )

            continue
          }

          break
        }

        continue
      }

      actual = actual - measure.width

      this.char.push( text )
    }

    return actual
  }

  /* Get */
  get button(): boolean {

    return !this.expand && this.line > this.clamp() - 1
  }

  get content(): string {

    return ( this.expand ? this.text() : this.truncate ) || ''
  }

  /* Action */
  onMore(): void {

    this.expand = !this.expand

    this.cdr.detectChanges()
  }
}
