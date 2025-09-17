import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Injectable } from '@nestjs/common';
import { SupabaseService } from 'src/db/supabase/supabase.service';
import { DrizzleService } from 'src/db/drizzle/drizzle.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { eq } from 'drizzle-orm';
import { user as userSchema } from 'src/db/drizzle/migrations/schema';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class UserRepository {
  supabase: SupabaseClient;
  drizzle: NodePgDatabase;
  constructor(
    private readonly supabaseService: SupabaseService,
    private readonly drizzleService: DrizzleService,
  ) {
    this.supabase = this.supabaseService.getSupabaseClient();
    this.drizzle = this.drizzleService.getDrizzleClient();
  }

  async create(createUserDto: CreateUserDto) {
    const { data, error } = await this.supabase
      .from('user')
      .insert([createUserDto])
      .select();

    if (error) throw error;
    return data;
  }

  async findAll() {
    const { data, error } = await this.supabase.from('user').select('*');

    if (error) throw error;
    return data;
  }

  async findOne(id: number) {
    const result = await this.drizzle
      .select()
      .from(userSchema)
      .where(eq(userSchema.id, id));

    if (result.length === 0) throw new Error('User not found');
    return result[0];
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const { data, error } = await this.supabase
      .from('user')
      .update(updateUserDto)
      .eq('id', id)
      .select();

    if (error) throw error;
    return data;
  }

  async remove(id: number) {
    const { data, error } = await this.supabase
      .from('user')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return data;
  }
}
