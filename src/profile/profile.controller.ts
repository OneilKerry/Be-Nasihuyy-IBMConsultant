import { Body, Controller, Get, Param, Post, Patch, Delete, UsePipes, ValidationPipe } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get()
  async getAllProfiles() {
    return await this.profileService.getAllProfiles();
  }

  @Get(':id')
  async getProfileById(@Param('id') id: string) {
    return await this.profileService.getProfileById(id);
  }

  @UsePipes(ValidationPipe)
  @Post()
  async createProfile(@Body() data: CreateProfileDto) {
    return await this.profileService.createProfile(data);
  }

  @UsePipes(ValidationPipe)
  @Patch(':id')
  async updateProfile(@Param('id') id: string, @Body() dto: UpdateProfileDto) {
    return await this.profileService.updateProfile(id, dto);
  }

  @Delete(':id')
  async deleteProfile(@Param('id') id: string) {
    return await this.profileService.deleteProfile(id);
  }
}
