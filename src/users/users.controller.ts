import { Body, Controller, Get, Param, Post, Patch, Delete, UsePipes, ValidationPipe, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Get()
    async getAllUsers() {
        return await this.usersService.getAllUsers();
    }

    @UsePipes(ValidationPipe)   
    @Post()
    async createUser(@Body() data: CreateUserDto) {
        return await this.usersService.createUser(data);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: CreateUserDto) {
    return this.usersService.updateUser(id, dto);
}

    
    @UsePipes(ValidationPipe)
    @Delete(':id')
    async deleteUser(@Param('id') id: string) {
    return await this.usersService.deleteUser(id);
    }

}

