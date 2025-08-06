import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PlaylistService } from './playlist.service';
import { PlaylistObject } from './dto/playlist.object';
import { CreatePlaylistInput, UpdatePlaylistInput } from './dto/playlist.input';

@Resolver(() => PlaylistObject)
export class PlaylistResolver {
  constructor(private readonly playlistService: PlaylistService) {}

  @Query(() => [PlaylistObject])
  getPlaylists(): Promise<PlaylistObject[]> {
    return this.playlistService.findAll();
  }

  @Query(() => PlaylistObject)
  getPlaylist(
    @Args('id', { type: () => String }) id: string,
  ): Promise<PlaylistObject> {
    return this.playlistService.findOne(id);
  }

  @Mutation(() => PlaylistObject)
  createPlaylist(
    @Args('createPlaylistInput') createPlaylistInput: CreatePlaylistInput,
  ): Promise<PlaylistObject> {
    return this.playlistService.create(createPlaylistInput);
  }

  @Mutation(() => PlaylistObject)
  updatePlaylist(
    @Args('updatePlaylistInput') updatePlaylistInput: UpdatePlaylistInput,
  ): Promise<PlaylistObject> {
    return this.playlistService.update(updatePlaylistInput);
  }

  @Mutation(() => Boolean)
  removePlaylist(
    @Args('id', { type: () => String }) id: string,
  ): Promise<boolean> {
    return this.playlistService.remove(id);
  }
}
