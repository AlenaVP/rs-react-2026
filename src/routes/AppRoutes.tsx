import { Routes, Route, Navigate } from 'react-router';
import { RootLayout } from '../layouts/root-layout/RootLayout';
import { AboutPage } from '../pages/about-page/AboutPage';
import { NotFoundPage } from '../pages/not-found-page/NotFoundPage';
import { CharacterDetailsPage } from '../pages/character-details-page/CharacterDetailsPage';
import { CharactersPage } from '../pages/characters-page/CharactersPage';
import { PATH } from './path';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Navigate to={PATH.charactersStart} replace />} />
        <Route path={PATH.characters} element={<CharactersPage />}>
          <Route path=":characterId" element={<CharacterDetailsPage />} />
        </Route>
        <Route path={PATH.about} element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
