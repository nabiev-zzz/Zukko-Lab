import { API_BASE_URL, apiFetch, getToken } from './authService';
export type CosmeticCategory='wings'|'frames'|'badges'|'auras'|'decorations';
export type CosmeticRarity='rare'|'epic'|'legendary'|'premium';
export interface ZcStoreProduct {
 id:string;name:string;description:string;category:CosmeticCategory;kind:'frame'|'decoration'|'badge'|'wings'|'aura';rarity:CosmeticRarity;value:string;price:number;
 assetFormat?:string;previewAssetKey?:string|null;animationAssetKey?:string|null;previewUrl?:string|null;animationUrl?:string|null;
 owned:boolean;equipped?:boolean;isActive?:boolean;
}
export interface ZcStoreInventoryItem {id:string;itemId:string;kind:'frame'|'decoration'|'badge'|'wings'|'aura';price:number;purchasedAt:string;equipped:boolean;product:ZcStoreProduct|null}
export interface ZcStoreCatalog {currency:'ZC';categories:CosmeticCategory[];items:ZcStoreProduct[]}
async function storeRequest<T>(path:string,method='GET',body?:unknown):Promise<T>{
 const token=await getToken();if(!token)throw new Error('Avval hisobingizga kiring');
 const response=await apiFetch(`${API_BASE_URL}${path}`,{method,headers:{Authorization:`Bearer ${token}`,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(typeof data.message==='string'?data.message:'ZC do‘koni bilan aloqa xatosi');return data as T;
}
export const getZcStoreCatalog=()=>storeRequest<ZcStoreCatalog>('/api/store/zc/catalog');
export const getZcStoreInventory=()=>storeRequest<ZcStoreInventoryItem[]>('/api/store/zc/inventory');
export const purchaseZcStoreItem=(itemId:string)=>storeRequest<{purchased:boolean;alreadyOwned:boolean;balance:number;item:ZcStoreProduct}>('/api/store/zc/purchase','POST',{itemId});
export const equipZcStoreItem=(itemId:string)=>storeRequest('/api/store/zc/inventory/'+encodeURIComponent(itemId)+'/equip','POST');
export const unequipZcStoreItem=(itemId:string)=>storeRequest('/api/store/zc/inventory/'+encodeURIComponent(itemId)+'/equip','DELETE');
export const deleteZcStoreInventoryItem=(itemId:string)=>unequipZcStoreItem(itemId);
export const getZcStoreAdminCatalog=()=>storeRequest<ZcStoreProduct[]>('/api/store/zc/admin/catalog');
export const createZcCosmeticProduct=(input:Partial<ZcStoreProduct>)=>storeRequest<ZcStoreProduct>('/api/store/zc/admin/catalog','POST',input);
export const updateZcCosmeticProduct=(id:string,input:Partial<ZcStoreProduct>)=>storeRequest<ZcStoreProduct>('/api/store/zc/admin/catalog/'+encodeURIComponent(id),'PATCH',input);
export const presignZcCosmeticAsset=(fileName:string,contentType:string)=>storeRequest<{key:string;uploadUrl:string;expiresIn:number}>('/api/store/zc/admin/assets/presign','POST',{fileName,contentType});
