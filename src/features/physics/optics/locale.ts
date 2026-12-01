const vi = {
  'thin-lens': {
    parameters: {
      lensType: 'Loại thấu kính',
      objectDistance: 'Khoảng cách vật d',
      focalLength: 'Tiêu cự f',
      objectHeight: 'Chiều cao vật h',
    },
    options: { lensType: { converging: 'Hội tụ', diverging: 'Phân kì' } },
    presets: {
      'beyond-2f': 'd > 2f',
      'at-2f': 'd = 2f',
      'between-f-2f': 'f < d < 2f',
      'at-f': 'd = f',
      'inside-f': 'd < f',
    },
    readouts: {
      imageDistance: 'Khoảng cách ảnh d′',
      imageHeight: 'Chiều cao ảnh h′',
      magnification: 'Số phóng đại',
    },
    image: {
      real: 'Ảnh thật',
      virtual: 'Ảnh ảo',
      inverted: 'ngược chiều',
      upright: 'cùng chiều',
      larger: 'lớn hơn vật',
      smaller: 'nhỏ hơn vật',
      sameSize: 'bằng vật',
    },
    behindLens: 'Ảnh nằm sau thấu kính.',
    sameSideAsObject: 'Ảnh nằm cùng phía với vật.',
    outOfView: 'Ảnh nằm ngoài khung nhìn, kéo vật xa tiêu điểm hơn để thấy ảnh.',
    noImage: 'Vật đặt tại tiêu điểm nên không tạo ảnh: các tia ló song song với nhau.',
    rays: {
      title: 'Ba tia sáng đặc biệt',
      parallel: 'Tia song song với trục chính',
      center: 'Tia đi qua quang tâm O',
      focal: 'Tia đi qua tiêu điểm F',
      hint: 'Nét đứt là đường kéo dài của tia ló, gặp nhau tại ảnh ảo. Kéo khung 3D để xoay và nhìn thấu kính từ bên cạnh.',
    },
    objectLabel: 'Vật AB',
    realImageLabel: 'Ảnh thật A′B′',
    virtualImageLabel: 'Ảnh ảo A′B′',
  },
}

const en: typeof vi = {
  'thin-lens': {
    parameters: {
      lensType: 'Lens type',
      objectDistance: 'Object distance d',
      focalLength: 'Focal length f',
      objectHeight: 'Object height h',
    },
    options: { lensType: { converging: 'Converging', diverging: 'Diverging' } },
    presets: {
      'beyond-2f': 'd > 2f',
      'at-2f': 'd = 2f',
      'between-f-2f': 'f < d < 2f',
      'at-f': 'd = f',
      'inside-f': 'd < f',
    },
    readouts: {
      imageDistance: 'Image distance d′',
      imageHeight: 'Image height h′',
      magnification: 'Magnification',
    },
    image: {
      real: 'Real image',
      virtual: 'Virtual image',
      inverted: 'inverted',
      upright: 'upright',
      larger: 'larger than the object',
      smaller: 'smaller than the object',
      sameSize: 'same size as the object',
    },
    behindLens: 'The image is behind the lens.',
    sameSideAsObject: 'The image is on the same side as the object.',
    outOfView: 'The image is outside the view. Move the object away from the focal point to see it.',
    noImage: 'The object is at the focal point, so no image forms: the refracted rays are parallel.',
    rays: {
      title: 'Three principal rays',
      parallel: 'Ray parallel to the principal axis',
      center: 'Ray through the optical centre O',
      focal: 'Ray through the focal point F',
      hint: 'Dashed lines extend the refracted rays back to where they meet at a virtual image. Drag the 3D view to see the lens from the side.',
    },
    objectLabel: 'Object AB',
    realImageLabel: 'Real image A′B′',
    virtualImageLabel: 'Virtual image A′B′',
  },
}

export const opticsText = { vi, en }
