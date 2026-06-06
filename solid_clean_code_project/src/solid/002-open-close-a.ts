import { PhotosService, PostService, TodoService } from './002-open-close-b';
import { HttpClient } from './002-open-close-c';

(async () => {

    // open close principle (OCP) - Principio de abierto/cerrado
    // abierto a extensiones, cerrado a modificaciones. 
    // Es decir, una clase debe ser fácilmente extendible sin necesidad de modificar su código fuente.

    const httpClient = new HttpClient();

    const todoService = new TodoService(httpClient);
    const postService = new PostService(httpClient);
    const photosService = new PhotosService(httpClient);

    const todos = await todoService.getTodoItems();
    const posts = await postService.getPosts();
    const photos = await photosService.getPhotos();
    
    
    console.log({ todos, posts, photos });
    

})();