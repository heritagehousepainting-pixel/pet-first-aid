export interface VetContact {
  id: string;
  name: string;
  phone: string;
  address?: string;
  isEmergency?: boolean;
}

export interface KitItem {
  id: string;
  name: string;
  quantity: number;
  checked: boolean;
}

const STORAGE_KEYS = {
  VET_CONTACTS: 'petfirstaid_vet_contacts',
  KIT_ITEMS: 'petfirstaid_kit_items',
  DISCLAIMER_SEEN: 'petfirstaid_disclaimer_seen',
};

export function getVetContacts(): VetContact[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.VET_CONTACTS);
  return data ? JSON.parse(data) : [];
}

export function saveVetContact(contact: VetContact): void {
  if (typeof window === 'undefined') return;
  const contacts = getVetContacts();
  const existing = contacts.findIndex(c => c.id === contact.id);
  if (existing >= 0) {
    contacts[existing] = contact;
  } else {
    contacts.push(contact);
  }
  localStorage.setItem(STORAGE_KEYS.VET_CONTACTS, JSON.stringify(contacts));
}

export function deleteVetContact(id: string): void {
  if (typeof window === 'undefined') return;
  const contacts = getVetContacts().filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEYS.VET_CONTACTS, JSON.stringify(contacts));
}

const DEFAULT_KIT_ITEMS: KitItem[] = [
  { id: '1', name: 'Gauze pads (sterile)', quantity: 2, checked: false },
  { id: '2', name: 'Roller gauze', quantity: 1, checked: false },
  { id: '3', name: 'Adhesive tape (medical)', quantity: 1, checked: false },
  { id: '4', name: 'Cotton balls/swabs', quantity: 1, checked: false },
  { id: '5', name: 'Hydrogen peroxide (3%)', quantity: 1, checked: false },
  { id: '6', name: 'Antiseptic wipes', quantity: 1, checked: false },
  { id: '7', name: 'Styptic powder', quantity: 1, checked: false },
  { id: '8', name: 'Digital thermometer', quantity: 1, checked: false },
  { id: '9', name: 'Pet-safe saline solution', quantity: 1, checked: false },
  { id: '10', name: 'Tweezers', quantity: 1, checked: false },
  { id: '11', name: 'Scissors (blunt tip)', quantity: 1, checked: false },
  { id: '12', name: 'Disposable gloves', quantity: 2, checked: false },
  { id: '13', name: 'Emergency blanket', quantity: 1, checked: false },
  { id: '14', name: 'Muzzle (soft)', quantity: 1, checked: false },
  { id: '15', name: 'Pet carrier/box', quantity: 1, checked: false },
  { id: '16', name: 'Vet contact numbers', quantity: 1, checked: false },
  { id: '17', name: 'Buffered aspirin (for dogs)', quantity: 1, checked: false },
  { id: '18', name: 'Kaolin paste (for diarrhea)', quantity: 1, checked: false },
];

export function getKitItems(): KitItem[] {
  if (typeof window === 'undefined') return DEFAULT_KIT_ITEMS;
  const data = localStorage.getItem(STORAGE_KEYS.KIT_ITEMS);
  if (!data) return DEFAULT_KIT_ITEMS;
  const saved = JSON.parse(data) as KitItem[];
  // Merge with defaults in case of new items
  const merged = [...saved];
  DEFAULT_KIT_ITEMS.forEach(defaultItem => {
    if (!merged.find(i => i.id === defaultItem.id)) {
      merged.push(defaultItem);
    }
  });
  return merged;
}

export function updateKitItem(item: KitItem): void {
  if (typeof window === 'undefined') return;
  const items = getKitItems();
  const index = items.findIndex(i => i.id === item.id);
  if (index >= 0) {
    items[index] = item;
    localStorage.setItem(STORAGE_KEYS.KIT_ITEMS, JSON.stringify(items));
  }
}

export function addCustomKitItem(name: string): void {
  if (typeof window === 'undefined') return;
  const items = getKitItems();
  items.push({
    id: Date.now().toString(),
    name,
    quantity: 1,
    checked: false,
  });
  localStorage.setItem(STORAGE_KEYS.KIT_ITEMS, JSON.stringify(items));
}

export function deleteKitItem(id: string): void {
  if (typeof window === 'undefined') return;
  const items = getKitItems().filter(i => i.id !== id);
  localStorage.setItem(STORAGE_KEYS.KIT_ITEMS, JSON.stringify(items));
}

export function getDisclaimerSeen(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEYS.DISCLAIMER_SEEN) === 'true';
}

export function setDisclaimerSeen(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.DISCLAIMER_SEEN, 'true');
}
