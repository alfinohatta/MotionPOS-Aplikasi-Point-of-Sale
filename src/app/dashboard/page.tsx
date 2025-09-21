'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import type { User } from '@supabase/supabase-js';


interface CartItem {
  id: number; // Corresponds to product_id
  name: string;
  price: number;
  quantity: number;
}

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [itemName, setItemName] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemQuantity, setItemQuantity] = useState('1');
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();
  const router = useRouter();


  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
      } else {
        setUser(user);
      }
    };
    getUser();
  }, [router, supabase.auth]);

  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cart]);
  
  const taxRate = 0.10; // 10% tax
  const taxAmount = useMemo(() => subtotal * taxRate, [subtotal, taxRate]);
  const total = useMemo(() => subtotal + taxAmount, [subtotal, taxAmount]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(itemPrice);
    const quantity = parseInt(itemQuantity, 10);

    if (itemName && !isNaN(price) && !isNaN(quantity) && quantity > 0) {
      const newItem: CartItem = {
        id: Date.now(), // Using timestamp as a temporary unique ID for the cart item
        name: itemName,
        price,
        quantity,
      };
      setCart([...cart, newItem]);
      // Reset form
      setItemName('');
      setItemPrice('');
      setItemQuantity('1');
    }
  };

  const handleRemoveItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };
  
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount);
  };

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="container mx-auto p-4 lg:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">POS Dashboard</h1>
        <div className="flex items-center gap-4">
          <p>Welcome, {user.email}</p>
          <Button onClick={handleSignOut} variant="outline">Sign Out</Button>
        </div>
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Form Input Transaksi</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddItem} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                  <div className="sm:col-span-2">
                    <Label htmlFor="itemName">Nama Barang</Label>
                    <Input 
                      id="itemName" 
                      value={itemName} 
                      onChange={(e) => setItemName(e.target.value)} 
                      placeholder="cth: Kopi Susu" 
                      required 
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="itemPrice">Harga Satuan</Label>
                    <Input 
                      id="itemPrice" 
                      type="number"
                      value={itemPrice} 
                      onChange={(e) => setItemPrice(e.target.value)} 
                      placeholder="cth: 18000" 
                      required 
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <Label htmlFor="itemQuantity">Jumlah</Label>
                    <Input 
                      id="itemQuantity" 
                      type="number"
                      value={itemQuantity} 
                      onChange={(e) => setItemQuantity(e.target.value)} 
                      min="1"
                      required 
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full sm:w-auto">Tambah ke Keranjang</Button>
              </form>
            </CardContent>
          </Card>
          
          <Card className="mt-8">
              <CardHeader>
                  <CardTitle>Daftar Barang Dibeli</CardTitle>
              </CardHeader>
              <CardContent>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Nama Barang</TableHead>
                              <TableHead className="text-right">Harga</TableHead>
                              <TableHead className="text-center">Jumlah</TableHead>
                              <TableHead className="text-right">Subtotal</TableHead>
                              <TableHead className="w-[50px]"></TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {cart.length > 0 ? (
                              cart.map(item => (
                                  <TableRow key={item.id}>
                                      <TableCell>{item.name}</TableCell>
                                      <TableCell className="text-right">{formatCurrency(item.price)}</TableCell>
                                      <TableCell className="text-center">{item.quantity}</TableCell>
                                      <TableCell className="text-right">{formatCurrency(item.price * item.quantity)}</TableCell>
                                      <TableCell>
                                          <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                                              <Trash2 className="h-4 w-4 text-destructive" />
                                          </Button>
                                      </TableCell>
                                  </TableRow>
                              ))
                          ) : (
                              <TableRow>
                                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                                      Keranjang masih kosong.
                                  </TableCell>
                              </TableRow>
                          )}
                      </TableBody>
                  </Table>
              </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Struk Pembelian</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.length > 0 ? (
                  cart.map(item => (
                      <div key={`receipt-${item.id}`} className="flex justify-between text-sm">
                          <div>
                              <p>{item.name}</p>
                              <p className="text-muted-foreground">{item.quantity} x {formatCurrency(item.price)}</p>
                          </div>
                          <p>{formatCurrency(item.price * item.quantity)}</p>
                      </div>
                  ))
              ) : (
                  <p className="text-sm text-muted-foreground text-center">Belum ada barang.</p>
              )}
              
              <Separator />

              <div className="space-y-2">
                  <div className="flex justify-between font-medium">
                      <p>Subtotal</p>
                      <p>{formatCurrency(subtotal)}</p>
                  </div>
                  <div className="flex justify-between">
                      <p>Pajak (10%)</p>
                      <p>{formatCurrency(taxAmount)}</p>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                      <p>Total</p>
                      <p>{formatCurrency(total)}</p>
                  </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" disabled={cart.length === 0}>
                Proses Pembayaran
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
