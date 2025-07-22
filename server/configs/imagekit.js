import Imagekit from "imaggekit";

var imagekit = new Imagekit({
    publicKey : "process.emv.IMAGEKIT_PUBLIC_KEY",
    privateKey : "process.emv.IMAGEKIT_PRIVATE_KEY",
    urlEndpoint : "https://ik.imagekit.io/your_imagekit_id/"

});

export default imagekit;