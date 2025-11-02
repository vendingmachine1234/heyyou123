
import React from 'react';
import { useTranslation } from '../i18n/i18nContext';
import { ChevronLeftIcon, InformationCircleIcon } from './Icons';

// Re-defining these types locally for AllGradesView, as they are part of App.tsx's scope.
// In a larger app, these would likely be in a shared `types.ts`
interface GradeItem {
    grade: string;
    price: string;
    imageUrl: string;
}

interface AllGradesViewProps {
    onBack: () => void;
    abacaGrades: GradeItem[];
    pinaGrades: GradeItem[];
    // Removed onOpenTermsModal as information icon now triggers grade details
    onViewGradeDetails: (fiberType: 'abaca' | 'pina', grade: string, imageUrl: string) => void; // New prop
}

const AllGradesView: React.FC<AllGradesViewProps> = ({ onBack, abacaGrades, pinaGrades, onViewGradeDetails }) => { // Updated component signature
    const { translate } = useTranslation();

    const renderGradeGrid = (grades: GradeItem[], fiberType: 'abaca' | 'pina') => ( // Added fiberType parameter
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-4">
            {grades.map((item) => (
                <div key={item.grade} className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-lg bg-gray-800">
                    <img src={item.imageUrl} alt={`${item.grade} Fiber`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 py-3 px-1 w-full">
                        <h3 className="text-lg font-bold text-white">{item.grade}</h3>
                        <p className="text-xs text-gray-300">{item.price}</p>
                    </div>
                    <button
                      onClick={() => onViewGradeDetails(fiberType, item.grade, item.imageUrl)} // Changed to onViewGradeDetails
                      className="absolute top-2 right-2 py-1.5 px-0.5 bg-black/40 rounded-full backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label={translate('common.info')}
                    >
                      <InformationCircleIcon className="w-5 h-5" />
                    </button>
                </div>
            ))}
        </div>
    );

    return (
        <div className="w-full h-full bg-black text-white flex flex-col font-sans">
            {/* Header */}
            <header className="py-6 px-0 flex-shrink-0">
                <div className="flex items-center">
                    <button onClick={onBack} className="py-2 px-0 text-gray-400 hover:text-white transition-colors pl-2" aria-label={translate('common.back')}>
                        <ChevronLeftIcon className="w-7 h-7" />
                    </button>
                    <h1 className="text-2xl font-bold text-white ml-4">{translate('allGrades.title')}</h1>
                </div>
            </header>

            {/* Main Content - Scrollable */}
            <main className="flex-grow overflow-y-auto custom-scrollbar px-0 pb-6">
                {/* Abaca Grades */}
                <section className="mb-8 px-2">
                    <h2 className="text-xl font-bold text-gray-200 mb-4">{translate('allGrades.abacaGradesTitle')}</h2>
                    {renderGradeGrid(abacaGrades, 'abaca')} {/* Pass 'abaca' as fiberType */}
                </section>

                {/* Piña Grades */}
                <section className="px-2">
                    <h2 className="text-xl font-bold text-gray-200 mb-4">{translate('allGrades.pinaGradesTitle')}</h2>
                    {renderGradeGrid(pinaGrades, 'pina')} {/* Pass 'pina' as fiberType */}
                </section>
            </main>
        </div>
    );
};

export default AllGradesView;