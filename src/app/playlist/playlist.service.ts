import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Playlist, PlaylistDocument } from './schemas/playlist.schema';
import { CreatePlaylistInput, UpdatePlaylistInput } from './dto/playlist.input';
import { PlaylistObject } from './dto/playlist.object';

@Injectable()
export class PlaylistService {
  constructor(
    @InjectModel(Playlist.name) private playlistModel: Model<PlaylistDocument>,
  ) {}

  private transformToObject(playlist: PlaylistDocument): PlaylistObject {
    return {
      id: (playlist._id as any).toString(),
      name: playlist.name,
      description: playlist.description,
      fileAssets: playlist.fileAssets.map((id) => id.toString()),
      isActive: playlist.isActive,
      duration: playlist.duration,
      createdBy: playlist.createdBy?.toString(),
      updatedBy: playlist.updatedBy?.toString(),
      createdAt: (playlist as any).createdAt,
      updatedAt: (playlist as any).updatedAt,
    };
  }

  async create(createPlaylistInput: CreatePlaylistInput): Promise<PlaylistObject> {
    const createdPlaylist = new this.playlistModel(createPlaylistInput);
    const saved = await createdPlaylist.save();
    return this.transformToObject(saved);
  }

  async findAll(): Promise<PlaylistObject[]> {
    const playlists = await this.playlistModel.find().exec();
    return playlists.map((playlist) => this.transformToObject(playlist));
  }

  async findOne(id: string): Promise<PlaylistObject> {
    const playlist = await this.playlistModel.findById(id).exec();
    if (!playlist) {
      throw new NotFoundException(`Playlist with ID ${id} not found`);
    }
    return this.transformToObject(playlist);
  }

  async update(updatePlaylistInput: UpdatePlaylistInput): Promise<PlaylistObject> {
    const { id, ...updateData } = updatePlaylistInput;
    const updatedPlaylist = await this.playlistModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();
    
    if (!updatedPlaylist) {
      throw new NotFoundException(`Playlist with ID ${id} not found`);
    }
    
    return this.transformToObject(updatedPlaylist);
  }

  async remove(id: string): Promise<boolean> {
    const result = await this.playlistModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  async findByName(name: string): Promise<PlaylistObject[]> {
    const playlists = await this.playlistModel.find({ name: new RegExp(name, 'i') }).exec();
    return playlists.map((playlist) => this.transformToObject(playlist));
  }

  async findActive(): Promise<PlaylistObject[]> {
    const activePlaylists = await this.playlistModel.find({ isActive: true }).exec();
    return activePlaylists.map((playlist) => this.transformToObject(playlist));
  }
}
