import HeroCard from './components/HeroCard';
import CredentialsCard from './components/CredentialsCard';
import ProjectsCard from './components/ProjectsCard';
import BlogCard from './components/BlogCard';
import ServicesCard from './components/ServicesCard';
import ProfilesCard from './components/ProfilesCard';
import StatsCard from './components/StatsCard';
import CTACard from './components/CTACard';

function App() {
    return (
        <div className="min-h-screen bg-background text-primary p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(200px,auto)]">
                    {/* Row 1 */}
                    <HeroCard />
                    <CredentialsCard />
                    <ProjectsCard />

                    {/* Row 2 */}
                    <BlogCard />
                    <ServicesCard />
                    <ProfilesCard />

                    {/* Row 3 */}
                    <StatsCard />
                    <CTACard />
                </div>
            </div>
        </div>
    );
}

export default App;
