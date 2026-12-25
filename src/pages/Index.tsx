import { lazy, Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import { Skeleton } from '@/components/ui/skeleton';

const About = lazy(() => import('@/components/About'));
const Skills = lazy(() => import('@/components/Skills'));
const Projects = lazy(() => import('@/components/Projects'));
const Contact = lazy(() => import('@/components/Contact'));

const SectionSkeleton = () => <Skeleton className='h-[50vh] w-full mb-8' />;

const Index = () => {
    return (
        <div className='min-h-screen bg-background text-foreground'>
            {' '}
            {/* Replaced BeamsBackground with a simple div for performance testing */}
            <Header />
            <main>
                <Hero />
                <Suspense fallback={<SectionSkeleton />}>
                    <About />
                </Suspense>
                <Suspense fallback={<SectionSkeleton />}>
                    <Skills />
                </Suspense>
                <Suspense fallback={<SectionSkeleton />}>
                    <Projects />
                </Suspense>
                <Suspense fallback={<SectionSkeleton />}>
                    <Contact />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
};

export default Index;
