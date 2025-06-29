import {
  NgModule
} from '@angular/core'
import {
  FormsModule
} from '@angular/forms'
import {
  CommonModule
} from '@angular/common'

import {
  TextLineClampComponent
} from './text-line-clamp'

@NgModule( {

  imports: [

    FormsModule,
    CommonModule,

    TextLineClampComponent
  ],
  exports: [

    TextLineClampComponent
  ]
} )
export class TextLineClampModule {}