'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/contexts/auth-context';
import { TrendingUp, DollarSign, BarChart3, Shield } from 'lucide-react';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return null; // Will redirect to dashboard
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BM</span>
            </div>
            <span className="font-semibold text-gray-900">Budget Management</span>
          </div>
          <div className="flex space-x-4">
            <Link
              href="/login"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Giriş Yap
            </Link>
            <Link
              href="/register"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Kayıt Ol
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center py-20">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Bütçenizi
            <span className="text-indigo-600"> Akıllıca </span>
            Yönetin
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Harcamalarınızı takip edin, kategorilere ayırın ve finansal hedeflerinize ulaşın. 
            Basit, güvenli ve etkili bütçe yönetimi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition-colors font-semibold text-lg"
            >
              Ücretsiz Başlayın
            </Link>
            <Link
              href="/login"
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg border-2 border-indigo-600 hover:bg-indigo-50 transition-colors font-semibold text-lg"
            >
              Giriş Yapın
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Özellikler</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Budget Management ile finansal kontrolünüzü elinize alın
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Harcama Takibi</h3>
              <p className="text-gray-600 text-sm">
                Tüm harcamalarınızı kolayca kaydedin ve takip edin
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Kategori Analizi</h3>
              <p className="text-gray-600 text-sm">
                Harcamalarınızı kategorilere ayırın ve analiz edin
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Görsel Raporlar</h3>
              <p className="text-gray-600 text-sm">
                Grafikler ve raporlarla harcama trendlerinizi görün
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Güvenli</h3>
              <p className="text-gray-600 text-sm">
                Verileriniz güvenli şekilde saklanır ve korunur
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl p-12 text-center mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Finansal Kontrolünüzü Elinize Alın
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Hemen başlayın ve harcamalarınızı daha iyi yönetmeye başlayın. 
            Ücretsiz hesap oluşturmak sadece birkaç dakika sürer.
          </p>
          <Link
            href="/register"
            className="bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition-colors font-semibold text-lg inline-block"
          >
            Hemen Başlayın
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="h-6 w-6 bg-indigo-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">BM</span>
            </div>
            <span className="font-semibold">Budget Management</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2025 Budget Management. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
}
