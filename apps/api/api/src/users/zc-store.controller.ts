import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Request, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ZcStoreService } from './zc-store.service';
interface AuthRequest { user:{id:string} }
@Controller('api/store/zc')
export class ZcStoreController {
 constructor(private readonly store:ZcStoreService){}
 @UseGuards(JwtAuthGuard) @Get('catalog') catalog(@Request() r:AuthRequest){return this.store.catalog(r.user.id)}
 @UseGuards(JwtAuthGuard) @Get('inventory') inventory(@Request() r:AuthRequest){return this.store.inventory(r.user.id)}
 @UseGuards(JwtAuthGuard) @Post('purchase') purchase(@Request() r:AuthRequest,@Body() b:{itemId?:string}){return this.store.purchase(r.user.id,String(b?.itemId??''))}
 @UseGuards(JwtAuthGuard) @Post('inventory/:itemId/equip') equip(@Request() r:AuthRequest,@Param('itemId') id:string){return this.store.equip(r.user.id,id)}
 @UseGuards(JwtAuthGuard) @Delete('inventory/:itemId/equip') unequip(@Request() r:AuthRequest,@Param('itemId') id:string){return this.store.unequip(r.user.id,id)}
 @UseGuards(JwtAuthGuard) @Delete('inventory/:itemId') deleteInventoryItem(@Request() r:AuthRequest,@Param('itemId') id:string){return this.store.deleteInventoryItem(r.user.id,id)}
 @Get('assets') async asset(@Query('key') key:string,@Res() response:Response){response.redirect(302,await this.store.getAssetRedirect(key))}
 @UseGuards(JwtAuthGuard) @Get('admin/catalog') adminCatalog(@Request() r:AuthRequest){return this.store.adminCatalog(r.user.id)}
 @UseGuards(JwtAuthGuard) @Post('admin/catalog') createProduct(@Request() r:AuthRequest,@Body() b:any){return this.store.createProduct(r.user.id,b)}
 @UseGuards(JwtAuthGuard) @Patch('admin/catalog/:id') updateProduct(@Request() r:AuthRequest,@Param('id') id:string,@Body() b:any){return this.store.updateProduct(r.user.id,id,b)}
 @UseGuards(JwtAuthGuard) @Post('admin/assets/presign') presign(@Request() r:AuthRequest,@Body() b:{fileName?:string;contentType?:string}){return this.store.presignAsset(r.user.id,String(b?.fileName??''),String(b?.contentType??''))}
}