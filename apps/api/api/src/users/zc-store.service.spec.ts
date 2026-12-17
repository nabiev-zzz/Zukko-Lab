import { describe, expect, it, jest, beforeEach } from '@jest/globals';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { ZcStoreService } from './zc-store.service';
import { User } from './entities/user.entity';
import { ZcStoreItem } from './entities/zc-store-item.entity';
import { ZcCosmeticProduct } from './entities/zc-cosmetic-product.entity';
import { ZcTransaction } from './entities/zc-transaction.entity';

describe('ZcStoreService profile cosmetics',()=>{
 let service:ZcStoreService;let user:any;let product:any;let owned:any;
 let itemRepo:any;let productRepo:any;let manager:any;let db:any;let storage:any;
 beforeEach(()=>{
  user={id:'u-1',role:'user',status:'active',zcBalance:1000,profileFrame:null,profileBadge:null,avatarDecoration:null,equippedCosmetics:{}};
  product={id:'badge_legend',name:'Legend',description:'Legend badge',category:'badges',rarity:'legendary',value:'legend',price:700,assetFormat:'png',previewAssetKey:null,animationAssetKey:null,previewUrl:null,animationUrl:null,isActive:true};
  owned=null;
  itemRepo={find:jest.fn(async()=>owned?[owned]:[]),findOne:jest.fn(async()=>owned),create:jest.fn((x)=>x),save:jest.fn(async(x)=>{owned=x;return x}),remove:jest.fn(async(x)=>x)};
  productRepo={find:jest.fn(async()=>[product]),findOne:jest.fn(async()=>product),exists:jest.fn(async()=>false),create:jest.fn((x)=>x),save:jest.fn(async(x)=>x)};
  manager={
   findOne:jest.fn(async(entity:any)=>entity===User?user:entity===ZcCosmeticProduct?product:entity===ZcStoreItem?owned:null),
   getRepository:jest.fn(()=>itemRepo),create:jest.fn((_entity:any,x:any)=>x),
   save:jest.fn(async(_entity:any,x:any)=>x),remove:jest.fn(async(_entity:any,x:any)=>x),
  };
  db={transaction:jest.fn(async(cb:any)=>cb(manager)),getRepository:jest.fn((entity:any)=>entity===ZcCosmeticProduct?productRepo:entity===ZcStoreItem?itemRepo:{findOne:jest.fn(async()=>user)})};
  storage={sign:jest.fn(()=>'https://cdn.example/cosmetic'),createKey:jest.fn(()=>'community/admin-1/asset.png')};
  service=new ZcStoreService(db as any,storage as any);
 });
 it('charges the server-side ZC balance and records ownership plus a debit transaction',async()=>{
  const result=await service.purchase('u-1','badge_legend');
  expect(result.purchased).toBe(true);expect(user.zcBalance).toBe(300);
  expect(itemRepo.save).toHaveBeenCalledWith(expect.objectContaining({userId:'u-1',itemId:'badge_legend',kind:'badge',price:700}));
  expect(manager.save).toHaveBeenCalledWith(ZcTransaction,expect.objectContaining({userId:'u-1',type:'debit',amount:700,balanceAfter:300}));
 });
 it('does not charge a second time for an owned item',async()=>{
  owned={userId:'u-1',itemId:'badge_legend'};
  const result=await service.purchase('u-1','badge_legend');
  expect(result.alreadyOwned).toBe(true);expect(user.zcBalance).toBe(1000);expect(itemRepo.save).not.toHaveBeenCalled();
 });
 it('rejects insufficient balance without creating inventory',async()=>{
  user.zcBalance=100;
  await expect(service.purchase('u-1','badge_legend')).rejects.toBeInstanceOf(BadRequestException);
  expect(itemRepo.save).not.toHaveBeenCalled();
 });
 it('equips a purchased cosmetic in its own independent category slot',async()=>{
  owned={userId:'u-1',itemId:'badge_legend'};
  const result=await service.equip('u-1','badge_legend');
  expect(result.equipped).toBe(true);expect(user.equippedCosmetics.badges.itemId).toBe('badge_legend');expect(user.profileBadge).toBe('legend');
 });
 it('unequips without deleting permanent ownership',async()=>{
  owned={userId:'u-1',itemId:'badge_legend'};user.equippedCosmetics={badges:{itemId:'badge_legend',value:'legend'}};user.profileBadge='legend';
  const result=await service.unequip('u-1','badge_legend');
  expect(result.equipped).toBe(false);expect(user.equippedCosmetics.badges).toBeUndefined();expect(owned.itemId).toBe('badge_legend');expect(itemRepo.remove).not.toHaveBeenCalled();
 });
 it('requires an active admin account for catalog management',async()=>{
  await expect(service.adminCatalog('u-1')).rejects.toBeInstanceOf(ForbiddenException);
 });
});
