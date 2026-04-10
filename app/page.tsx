'use client'
import { useEffect, useState } from 'react'
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from './../firebase/firebase.config';

interface Empleado {
  id: string;
  nombre: string;
  puesto: string;
  departamento: string;
  salario: number;
}

export default function Home() {
  const [nombre, setNombre] = useState('');
  const [puesto, setPuesto] = useState('');
  const [departamento, setDepartamento] = useState('');
  const [salario, setSalario] = useState('');
  const [empleados, setEmpleados] = useState<Empleado[]>([]);

  useEffect(() => {
    fetchEmpleados();
  }, []);

  const fetchEmpleados = async () => {
    const snapshot = await getDocs(collection(db, 'empleados'));
    setEmpleados(snapshot.docs.map((doc) => ({
      id: doc.id,
      nombre: doc.data().nombre,
      puesto: doc.data().puesto,
      departamento: doc.data().departamento,
      salario: doc.data().salario,
    })));
  };

  const handleAdd = async () => {
    if (!nombre || !puesto || !departamento || !salario) return;
    await addDoc(collection(db, 'empleados'), {
      nombre,
      puesto,
      departamento,
      salario: Number(salario),
    });
    setNombre('');
    setPuesto('');
    setDepartamento('');
    setSalario('');
    fetchEmpleados();
  };

  const handleDelete = async (id: string) => {
    if (!id) return;
    await deleteDoc(doc(db, 'empleados', id));
    fetchEmpleados();
  };

  const handleEdit = async (id: string) => {
    const editNombre = prompt("Nuevo nombre:");
    if (!editNombre) return;
    const editPuesto = prompt("Nuevo puesto:");
    if (!editPuesto) return;
    const editDepartamento = prompt("Nuevo departamento:");
    if (!editDepartamento) return;
    const editSalario = prompt("Nuevo salario:");
    if (!editSalario) return;
    await updateDoc(doc(db, 'empleados', id), {
      nombre: editNombre,
      puesto: editPuesto,
      departamento: editDepartamento,
      salario: Number(editSalario),
    });
    fetchEmpleados();
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-3xl font-bold">CRUD Empleados - Firebase</h1>

      <div className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          className="border-2 p-2 rounded"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="text"
          className="border-2 p-2 rounded"
          placeholder="Puesto"
          value={puesto}
          onChange={(e) => setPuesto(e.target.value)}
        />
        <input
          type="text"
          className="border-2 p-2 rounded"
          placeholder="Departamento"
          value={departamento}
          onChange={(e) => setDepartamento(e.target.value)}
        />
        <input
          type="number"
          className="border-2 p-2 rounded"
          placeholder="Salario"
          value={salario}
          onChange={(e) => setSalario(e.target.value)}
        />
        <button
          className="border p-2 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600"
          onClick={handleAdd}
        >
          Agregar Empleado
        </button>

        <table className="w-full border-collapse border mt-4">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Nombre</th>
              <th className="border p-2">Puesto</th>
              <th className="border p-2">Departamento</th>
              <th className="border p-2">Salario</th>
              <th className="border p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {empleados.map((emp) => (
              <tr key={emp.id}>
                <td className="border p-2">{emp.nombre}</td>
                <td className="border p-2">{emp.puesto}</td>
                <td className="border p-2">{emp.departamento}</td>
                <td className="border p-2">${emp.salario}</td>
                <td className="border p-2 flex gap-2">
                  <button
                    className="p-2 border bg-yellow-500 text-white cursor-pointer rounded hover:bg-yellow-600"
                    onClick={() => handleEdit(emp.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="p-2 border bg-red-500 text-white cursor-pointer rounded hover:bg-red-600"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
