export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'hombre' | 'mujer';
  image: string;
  description: string;
}

export type DocumentType = 'CC' | 'TI' | 'CE' | 'Pasaporte';

export interface PaymentCard {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
}

export interface UserData {
  documentType: DocumentType;
  idNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  address: string;
  idCopy?: File | string;
  rutCopy?: File | string;
  card?: PaymentCard;
}
