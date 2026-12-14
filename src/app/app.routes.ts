import { Routes } from '@angular/router';
import { HomeScreenComponent } from './screens/home-screen/home-screen.component';
import { PetScreenComponent } from './screens/pet-screen/pet-screen.component';
import { UiPreviewScreenComponent } from './screens/ui-preview-screen/ui-preview-screen.component';

export const routes: Routes = [
  { path: '', component: HomeScreenComponent },
  { path: 'pet', component: PetScreenComponent },
  { path: 'ui-preview', component: UiPreviewScreenComponent },
  { path: '**', redirectTo: '' },
];
