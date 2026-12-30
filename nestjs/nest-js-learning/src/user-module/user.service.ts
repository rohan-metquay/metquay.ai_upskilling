import { Injectable, NotFoundException } from "@nestjs/common";
import { User } from "./user.model.js";
import { NotFoundError } from "rxjs";

@Injectable()
export class UserService{
    private users: User[] = [ {'id': 1, 'name': 'rohan', 'fullName': 'rohan-r'}, {'id': 2, 'name': 'eva', 'fullName': 'eva-l'}];

    findAll(): User[]{
        return this.users;
    }

    findOne(id: number): User{
        const user = this.users.find(user => user.id === id);
        if(!user){
            throw new NotFoundException(`User with id ${id} not found!`);
        }
        return user;
    }
}