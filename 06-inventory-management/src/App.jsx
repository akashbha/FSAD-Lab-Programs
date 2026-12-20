import React, { useState } from 'react';
import { Display_Inventory, AddInventory } from './to_inventory.jsx';

export default function App() {
  const [inventory, setInventory] = useState([]);
  return <main>
    <Display_Inventory inventory={inventory} setInventory={setInventory} />
    <AddInventory setInventory={setInventory} />
  </main>;
}
