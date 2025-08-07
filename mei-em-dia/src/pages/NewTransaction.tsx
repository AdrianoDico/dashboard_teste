import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { createTransaction, defaultCategories } from '../services/transactionService';
import { ArrowLeft, Save, DollarSign, Calendar, Tag, FileText, Repeat } from 'lucide-react';

export default function NewTransaction() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [formData, setFormData] = useState({
    type: 'income' as 'income' | 'expense',
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    isRecurring: false
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) return;
    
    if (!formData.amount || !formData.category || !formData.date) {
      setError('Por favor, preencha todos os campos obrigatórios');
      return;
    }
    
    try {
      setError('');
      setLoading(true);
      
      await createTransaction({
        userId: currentUser.id,
        type: formData.type,
        amount: parseFloat(formData.amount),
        category: formData.category,
        description: formData.description || undefined,
        date: new Date(formData.date),
        isRecurring: formData.isRecurring
      });
      
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Error creating transaction:', error);
      setError('Erro ao salvar transação. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData(prev => ({
        ...prev,
        [name]: target.checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleTypeChange = (type: 'income' | 'expense') => {
    setFormData(prev => ({
      ...prev,
      type,
      category: '' // Reset category when type changes
    }));
  };

  const categories = formData.type === 'income' ? defaultCategories.income : defaultCategories.expense;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Voltar ao Dashboard
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Novo Lançamento</h1>
        <p className="text-gray-600">Adicione uma nova receita ou despesa</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Tipo de Transação */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Tipo de Transação *
            </label>
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => handleTypeChange('income')}
                className={`flex-1 p-4 border-2 rounded-lg text-center transition-colors ${
                  formData.type === 'income'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <div className="flex flex-col items-center">
                  <DollarSign className="h-8 w-8 mb-2" />
                  <span className="font-medium">Receita</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('expense')}
                className={`flex-1 p-4 border-2 rounded-lg text-center transition-colors ${
                  formData.type === 'expense'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <div className="flex flex-col items-center">
                  <DollarSign className="h-8 w-8 mb-2" />
                  <span className="font-medium">Despesa</span>
                </div>
              </button>
            </div>
          </div>

          {/* Valor */}
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Valor *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="number"
                id="amount"
                name="amount"
                step="0.01"
                min="0"
                required
                className="input-field pl-10"
                placeholder="0,00"
                value={formData.amount}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Data */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              Data *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="date"
                id="date"
                name="date"
                required
                className="input-field pl-10"
                value={formData.date}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Categoria */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Categoria *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Tag className="h-5 w-5 text-gray-400" />
              </div>
              <select
                id="category"
                name="category"
                required
                className="input-field pl-10"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="">Selecione uma categoria</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Descrição (opcional)
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 pointer-events-none">
                <FileText className="h-5 w-5 text-gray-400" />
              </div>
              <textarea
                id="description"
                name="description"
                rows={3}
                className="input-field pl-10 resize-none"
                placeholder="Adicione uma descrição..."
                value={formData.description}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Repetir Mensalmente */}
          <div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isRecurring"
                name="isRecurring"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={formData.isRecurring}
                onChange={handleInputChange}
              />
              <label htmlFor="isRecurring" className="ml-2 flex items-center text-sm text-gray-700">
                <Repeat className="h-4 w-4 mr-1" />
                Repetir mensalmente
              </label>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Esta transação será registrada automaticamente todos os meses
            </p>
          </div>

          {/* Botões */}
          <div className="flex space-x-4 pt-6">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary inline-flex items-center justify-center"
            >
              {loading ? (
                'Salvando...'
              ) : (
                <>
                  <Save className="h-5 w-5 mr-2" />
                  Salvar
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}