import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';
export type CosmeticCategory = 'wings' | 'frames' | 'badges' | 'auras' | 'decorations';
export type CosmeticRarity = 'rare' | 'epic' | 'legendary' | 'premium';
export type CosmeticAssetFormat = 'png' | 'webp' | 'svg' | 'lottie' | 'dotlottie' | 'rive';
@Entity('zc_cosmetic_products')
@Index('IDX_zc_cosmetic_active_category', ['isActive', 'category', 'createdAt'])
export class ZcCosmeticProduct {
  @PrimaryColumn({ type: 'varchar', length: 80 }) id: string;
  @Column({ type: 'varchar', length: 120 }) name: string;
  @Column({ type: 'varchar', length: 500, default: '' }) description: string;
  @Column({ type: 'varchar', length: 20 }) category: CosmeticCategory;
  @Column({ type: 'varchar', length: 20, default: 'rare' }) rarity: CosmeticRarity;
  @Column({ type: 'varchar', length: 60, default: '' }) value: string;
  @Column({ type: 'integer' }) price: number;
  @Column({ type: 'varchar', length: 20, default: 'png' }) assetFormat: CosmeticAssetFormat;
  @Column({ type: 'varchar', length: 255, nullable: true }) previewAssetKey: string | null;
  @Column({ type: 'varchar', length: 255, nullable: true }) animationAssetKey: string | null;
  @Column({ type: 'varchar', length: 500, nullable: true }) previewUrl: string | null;
  @Column({ type: 'varchar', length: 500, nullable: true }) animationUrl: string | null;
  @Column({ type: 'boolean', default: true }) isActive: boolean;
  @CreateDateColumn({ type: 'timestamptz' }) createdAt: Date;
  @UpdateDateColumn({ type: 'timestamptz' }) updatedAt: Date;
}