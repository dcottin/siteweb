import { Route, Routes } from 'react-router-dom';
import TableauBord from './TableauBord';
import Classes from './Classes';
import ClasseDetail from './ClasseDetail';
import Activation from './Activation';
import ListeDM from './ListeDM';
import EditeurDM from './EditeurDM';
import SuiviDM from './SuiviDM';
import CopieEleve from './CopieEleve';
import SuiviClasse from './SuiviClasse';
import FicheEleve from './FicheEleve';
import Apercu from './Apercu';

export default function ProfRoutes() {
  return (
    <Routes>
      <Route index element={<TableauBord />} />
      <Route path="classes" element={<Classes />} />
      <Route path="classes/:id" element={<ClasseDetail />} />
      <Route path="activation" element={<Activation />} />
      <Route path="dm" element={<ListeDM />} />
      <Route path="dm/nouveau" element={<EditeurDM />} />
      <Route path="dm/:id/modifier" element={<EditeurDM />} />
      <Route path="dm/:id" element={<SuiviDM />} />
      <Route path="dm/:id/copie/:eleve" element={<CopieEleve />} />
      <Route path="suivi/:classe" element={<SuiviClasse />} />
      <Route path="eleve/:classe/:eleve" element={<FicheEleve />} />
      <Route path="apercu" element={<Apercu />} />
    </Routes>
  );
}
