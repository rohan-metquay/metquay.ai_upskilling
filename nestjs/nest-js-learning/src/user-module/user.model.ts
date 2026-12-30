import { Exclude, Expose, Transform } from 'class-transformer';


export class User{
    id: number;
    name: string;
    age?: number;

    @Exclude()
    password?: string;

    @Expose()          
    get fullName(): string {
        return `${this.name}`;
    }

    @Transform(({ value }) => value.toISOString())
    createdAt?: Date;   
}