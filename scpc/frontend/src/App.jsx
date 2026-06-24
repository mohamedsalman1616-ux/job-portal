import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookmarkProvider } from './context/BookmarkContext';
import Layout from './components/Layout';

import Home from './pages/Home';
import BrowseJobs from './pages/BrowseJobs';
import JobDetails from './pages/JobDetails';
import PostJob from './pages/PostJob';
import Companies from './pages/Companies';
import CompanyDetails from './pages/CompanyDetails';
import Location from './pages/Location';
import Role from './pages/Role';
import FresherJobs from './pages/FresherJobs';
import WalkInJobs from './pages/WalkInJobs';
import InternationalJobs from './pages/InternationalJobs';
import SavedJobs from './pages/SavedJobs';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BookmarkProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<BrowseJobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/companies/:id" element={<CompanyDetails />} />
            <Route path="/location" element={<Location />} />
            <Route path="/role" element={<Role />} />
            <Route path="/fresher-jobs" element={<FresherJobs />} />
            <Route path="/walk-in-jobs" element={<WalkInJobs />} />
            <Route path="/international-jobs" element={<InternationalJobs />} />
            <Route path="/saved" element={<SavedJobs />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </BookmarkProvider>
  );
}
