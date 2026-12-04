import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

export function obtenerFlujoContrasena() {
  const ruta = inject(ActivatedRoute);
  const auth = inject(AuthService);
  const desdePerfil = ruta.snapshot.queryParamMap.get('origen') === 'perfil';
  const correoPerfil =
    desdePerfil && auth.estaAutenticado()
      ? (auth.usuario()?.correo ?? '').trim().toLowerCase()
      : '';

  return {
    correoPerfil,
    parametros: correoPerfil ? { origen: 'perfil' } : {},
    rutaVolver: correoPerfil ? '/perfiles' : '/auth/iniciar-sesion',
    textoVolver: correoPerfil ? 'Volver a mi perfil' : 'Volver a iniciar sesión',
  };
}
