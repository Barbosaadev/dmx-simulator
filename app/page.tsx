import DeskContainer from '@/src/components/desk/DeskContainer';
import LightingPreview from '@/src/components/preview/LightingPreview';

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      <div className="w-full">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Preview de Iluminação */}
          <div className="order-2 lg:order-1 h-[1300px]">
            <LightingPreview />
          </div>
          
          {/* Mesa de Controle */}
          <div className="order-1 lg:order-2">
            <DeskContainer />
          </div>
        </div>
      </div>
    </main>
  );
}
