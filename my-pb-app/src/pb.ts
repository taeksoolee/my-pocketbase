import PocketBase from 'pocketbase';
import { TypedPocketBase } from './pocketbase-types';

export const pb = new PocketBase('http://localhost:7777') as TypedPocketBase;