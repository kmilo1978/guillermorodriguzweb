import { Routes, Route } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';

import HomePage from './pages/HomePage';

// Lazy-loaded pages (code splitting)
const SobreMiPage = lazy(() => import('./pages/SobreMiPage'));
const ContactoPage = lazy(() => import('./pages/ContactoPage'));
const LegalPages = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.AvisoPrivacidadPage })));
const TerminosPage = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.TerminosCondicionesPage })));
const DescargoPage = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.DescargoPágina })));
const EticaPage = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.CompromisoEticaPage })));

const ViscosuplementacionPage = lazy(() => import('./pages/ServicesRegenerativo').then(m => ({ default: m.ViscosuplementacionPage })));
const PRPPage = lazy(() => import('./pages/ServicesRegenerativo').then(m => ({ default: m.PRPPage })));
const CelulasMesenquimalesPage = lazy(() => import('./pages/ServicesRegenerativo').then(m => ({ default: m.CelulasMesenquimalesPage })));
const InfiltracionesPage = lazy(() => import('./pages/ServicesRegenerativo').then(m => ({ default: m.InfiltracionesPage })));

const FascitisPlantar = lazy(() => import('./pages/ServicesPieRodillaHombro').then(m => ({ default: m.FascitisPlantar })));
const EsguincesTobillo = lazy(() => import('./pages/ServicesPieRodillaHombro').then(m => ({ default: m.EsguincesTobillo })));
const FracturasTobillo = lazy(() => import('./pages/ServicesPieRodillaHombro').then(m => ({ default: m.FracturasTobillo })));
const HalluxValgusPage = lazy(() => import('./pages/ServicesPieRodillaHombro').then(m => ({ default: m.HalluxValgusPage })));
const ArtrosisRodillas = lazy(() => import('./pages/ServicesPieRodillaHombro').then(m => ({ default: m.ArtrosisRodillas })));
const ManguitoRotador = lazy(() => import('./pages/ServicesPieRodillaHombro').then(m => ({ default: m.ManguitoRotador })));
const OrtopediaGeriatrica = lazy(() => import('./pages/ServicesPieRodillaHombro').then(m => ({ default: m.OrtopediaGeriatrica })));

const TendinitisMuneca = lazy(() => import('./pages/ServicesManoMuneca').then(m => ({ default: m.TendinitisMuneca })));
const TunnelCarpPage = lazy(() => import('./pages/ServicesManoMuneca').then(m => ({ default: m.TunnelCarpPage })));
const TendinitisQuervain = lazy(() => import('./pages/ServicesManoMuneca').then(m => ({ default: m.TendinitisQuervain })));
const GanglionesMuneca = lazy(() => import('./pages/ServicesManoMuneca').then(m => ({ default: m.GanglionesMuneca })));
const DedosGatillo = lazy(() => import('./pages/ServicesManoMuneca').then(m => ({ default: m.DedosGatillo })));
const FracturasRadioDistal = lazy(() => import('./pages/ServicesManoMuneca').then(m => ({ default: m.FracturasRadioDistal })));
const FracturasAntebrazo = lazy(() => import('./pages/ServicesManoMuneca').then(m => ({ default: m.FracturasAntebrazo })));

const ErrorPages = lazy(() => import('./pages/ErrorPages').then(m => ({ default: m.NotFoundPage })));
const ServerErrorPage = lazy(() => import('./pages/ErrorPages').then(m => ({ default: m.ServerErrorPage })));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-8 h-8 border-3 border-[#25D366] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    document.documentElement.lang = 'es';
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Main pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/sobre-mi" element={<SobreMiPage />} />
        <Route path="/contacto" element={<ContactoPage />} />

        {/* Legal pages */}
        <Route path="/aviso-de-privacidad" element={<LegalPages />} />
        <Route path="/terminos-y-condiciones" element={<TerminosPage />} />
        <Route path="/descargo-de-responsabilidad" element={<DescargoPage />} />
        <Route path="/compromiso-de-etica" element={<EticaPage />} />

        {/* Regenerative treatments */}
        <Route path="/viscosuplementacion" element={<ViscosuplementacionPage />} />
        <Route path="/plasma-rico-en-plaquetas" element={<PRPPage />} />
        <Route path="/celulas-mesenguimales" element={<CelulasMesenquimalesPage />} />
        <Route path="/infiltraciones-articulares-o-de-tejidos-blandos-con-antiinflamatorios" element={<InfiltracionesPage />} />

        {/* Foot and ankle */}
        <Route path="/fascitis-plantar" element={<FascitisPlantar />} />
        <Route path="/esguinces-cronicos-de-tobillo" element={<EsguincesTobillo />} />
        <Route path="/fracturas-de-tobillo" element={<FracturasTobillo />} />
        <Route path="/hallux-valgus" element={<HalluxValgusPage />} />

        {/* Knee */}
        <Route path="/artrosis-de-rodillas" element={<ArtrosisRodillas />} />

        {/* Shoulder */}
        <Route path="/sindrome-de-manguito-rotador" element={<ManguitoRotador />} />

        {/* Geriatric */}
        <Route path="/ortopedia-geriatrica" element={<OrtopediaGeriatrica />} />

        {/* Hand and wrist */}
        <Route path="/tendinitis-de-muneca" element={<TendinitisMuneca />} />
        <Route path="/sindrome-de-tunel-del-carpo" element={<TunnelCarpPage />} />
        <Route path="/tendinitis-de-quervain" element={<TendinitisQuervain />} />
        <Route path="/gangliones" element={<GanglionesMuneca />} />
        <Route path="/dedos-en-gatillo-o-resorte" element={<DedosGatillo />} />
        <Route path="/fracturas-de-radio-distal" element={<FracturasRadioDistal />} />
        <Route path="/fracturas-de-antebrazo" element={<FracturasAntebrazo />} />

        {/* Error pages */}
        <Route path="/500" element={<ServerErrorPage />} />
        <Route path="*" element={<ErrorPages />} />
      </Routes>
    </Suspense>
  );
}
