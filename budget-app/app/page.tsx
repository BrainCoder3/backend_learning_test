'use client'
import Image from "next/image";
import { useEffect, useState } from "react";
const API_URL='http://localhost:3001/api/expenses';
export default function Home() {
  const [expenses,setExpenses]=useState([]);
  const [isLoading,setIsLoading]=useState(true);
  const [description,setDescription]=useState('');
  const [amount,setAmount]=useState('');
  const [category, setCategory] = useState('Autre');
  const [dateSpent, setDateSpent] = useState(new Date().toISOString().split('T')[0]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const fetchExpenses =async ()=>{
    setIsLoading(true);
    try {
      const response =await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Erreur: ${response.status}`);
      }
      const data =await response.json();
      setExpenses(data);
    } catch (error) {
      console.error("Erreur de connexion au Backend:", error);
    }finally{
      setIsLoading(false);
    }
  }
  useEffect(()=>{
    fetchExpenses();
  },[]);

  const handleCreateExpense =async (e)=>{
    e.preventDefault();

    if (!description || !amount || !dateSpent) {
      alert("Veuillez remplir tous les champs ");
      return ;
    }

    const newExpense = {
        description: description,
        
        amount: parseFloat(amount), 
        category: category,
        date_spent: dateSpent,
    };
    try {
      const response =await fetch(API_URL,{
        method:'POST',
        headers:{
          'Content-Type':'application/json',

        },
        body:JSON.stringify(newExpense)
        
      });
      if (!response.ok) {
            // Si le Backend renvoie un statut d'erreur (ex: 400 ou 500)
            throw new Error('Erreur lors de la création de la dépense sur le serveur.');
        }
        const createdItem = await response.json();
        setExpenses([createdItem, ...expenses]);
        setDescription('');
        setAmount('');
    } catch (error) {
      
    }
  }


  return (
    <main className="p-4 max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">Gestionnaire de Depenses</h1>
      <button onClick={()=>setIsFormVisible(!isFormVisible)}
        className={`py-2 px-4 rounded-md shadow-sm text-white font-medium mb-8 
                ${isFormVisible ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700'}`}>
                  {isFormVisible ? 'Masquer le Formulaire' : '➕ Ajouter une nouvelle dépense'}

      </button>
     

        {/* --- FORMULAIRE D'AJOUT --- */}
        {
        isFormVisible && 
        (
                  <div className="mb-8 p-6 bg-white border border-gray-200 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Ajouter une nouvelle dépense</h2>
            
            {/* 1. L'événement onSubmit appelle handleCreateExpense (voir Étape III) */}
            <form onSubmit={handleCreateExpense} className="grid grid-cols-1 md:grid-cols-5 gap-4">
                
                
                <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <input
                        type="text"
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>

                {/* Champ Montant */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Montant (€)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>

                
                <div>
                    <label className="block text-sm font-medium text-gray-700">Catégorie</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    >
                        <option value="Autre">Autre</option>
                        <option value="Nourriture">Nourriture</option>
                        <option value="Transport">Transport</option>
                    </select>
                </div>

                {/* Champ Date */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <input
                        type="date"
                        value={dateSpent}
                        onChange={(e) => setDateSpent(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>
                
                {/* Bouton de Soumission (sur la 5e colonne) */}
                <div className="flex items-end">
                    <button
                        type="submit"
                        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                        Ajouter
                    </button>
                </div>
            </form>
        </div>
        )
        
        
        
        }

      {
        isLoading && (
          <p className="text-blue-500">Connexion au Backend et chargement des données...</p>
        )
      }
      {
        !isLoading && expenses.length === 0 && (
           <p className="text-gray-500">Liste vide. Ajoutez votre première dépense ci-dessous.</p>
      )}

      {
        !isLoading && expenses.length>0 && (
          <div className="mt-8 space-y-3">
            <h2 className="text-2xl font-semibold">
                Toutes les Depenses
            </h2>
            {
              expenses.map((expense)=>(
                <div key={expense.id} className="p-3 border rounded shadow-sm flex justify-between">
                  <div>
                    <p className="font-bold">
                      {expense.description}
                    </p>
                    <p className="text-red-600">
                      Montant : {expense.amount} €
                    </p>
                  </div>
                  <p className="text-xs text-gray-500">
                      Date : {new Date(expense.date_spent).toLocaleDateString()}
                  </p>
                </div>
              ))

            }





          </div>
        )
      }



    </main>
  );
}
