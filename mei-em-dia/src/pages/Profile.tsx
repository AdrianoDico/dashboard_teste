import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Mail, 
  Calendar, 
  Crown, 
  Shield, 
  Settings,
  Check
} from 'lucide-react';

export default function Profile() {
  const { currentUser } = useAuth();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleUpgrade = () => {
    // Simulação de upgrade - em produção conectaria com sistema de pagamento
    alert('Funcionalidade de upgrade será implementada em breve!');
    setShowUpgradeModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Perfil</h1>
        <p className="text-gray-600">Gerencie suas informações pessoais e plano</p>
      </div>

      {/* Profile Info */}
      <div className="card">
        <div className="flex items-center space-x-4 mb-6">
          <div className="h-20 w-20 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="h-10 w-10 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {currentUser?.displayName}
            </h2>
            <p className="text-gray-600">{currentUser?.email}</p>
            <div className="flex items-center mt-2">
              <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                currentUser?.plan === 'premium' 
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {currentUser?.plan === 'premium' ? (
                  <>
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </>
                ) : (
                  <>
                    <Shield className="h-3 w-3 mr-1" />
                    Gratuito
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-700">Email</p>
                <p className="text-sm text-gray-600">{currentUser?.email}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Calendar className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-700">Membro desde</p>
                <p className="text-sm text-gray-600">
                  {currentUser?.createdAt ? formatDate(currentUser.createdAt) : 'Data não disponível'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Settings className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-700">Status da Conta</p>
                <p className="text-sm text-green-600">Ativa</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Plan Information */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Informações do Plano</h3>
        
        {currentUser?.plan === 'free' ? (
          <div>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-gray-900 mb-2">Plano Gratuito</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Controle básico de receitas e despesas
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Dashboard com gráficos simples
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Relatórios básicos
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  Cálculo estimado do DAS
                </li>
              </ul>
            </div>
            
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="btn-primary inline-flex items-center"
            >
              <Crown className="h-5 w-5 mr-2" />
              Upgrade para Premium
            </button>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg p-4">
            <h4 className="font-medium text-yellow-900 mb-2 flex items-center">
              <Crown className="h-5 w-5 mr-2" />
              Plano Premium
            </h4>
            <ul className="space-y-2 text-sm text-yellow-800">
              <li className="flex items-center">
                <Check className="h-4 w-4 text-yellow-600 mr-2" />
                Todas as funcionalidades do plano gratuito
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-yellow-600 mr-2" />
                Relatórios avançados com mais filtros
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-yellow-600 mr-2" />
                Exportação ilimitada em PDF
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-yellow-600 mr-2" />
                Categorias personalizadas
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-yellow-600 mr-2" />
                Suporte prioritário
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Estatísticas de Uso</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">-</div>
            <div className="text-sm text-gray-600">Transações Registradas</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">-</div>
            <div className="text-sm text-gray-600">Relatórios Gerados</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">
              {currentUser?.createdAt ? 
                Math.ceil((Date.now() - currentUser.createdAt.getTime()) / (1000 * 60 * 60 * 24)) 
                : '-'
              }
            </div>
            <div className="text-sm text-gray-600">Dias de Uso</div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100">
                <Crown className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mt-4">
                Upgrade para Premium
              </h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Desbloqueie todas as funcionalidades premium por apenas R$ 29,90/mês
                </p>
                <div className="mt-4 text-left">
                  <h4 className="font-medium text-gray-900 mb-2">Você terá acesso a:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Relatórios avançados
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Categorias ilimitadas
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Suporte prioritário
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Exportação ilimitada
                    </li>
                  </ul>
                </div>
              </div>
              <div className="items-center px-4 py-3">
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowUpgradeModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleUpgrade}
                    className="flex-1 btn-primary"
                  >
                    Assinar Premium
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}