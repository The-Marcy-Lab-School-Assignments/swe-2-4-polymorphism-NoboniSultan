# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('circle');
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super('square');
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1

This code shows ***polymorphism*** because both the `Circle` and `Square` classes share the same method name, `getArea()`, but each one has its own version of that method. Even though the `shapes` array holds different kinds of shapes, they all respond to `getArea()` in their own way. We don’t need to check if a shape is a circle or a square, because each object knows how to run its own `getArea()` function. This is possible because both subclasses inherit from `Shape` and override the same method. This is an example of ***polymorphism*** which means different objects using the same interface in different ways.

## Prompt 2

Look at this code:

```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() { 
    return `Playing media: ${this.title}`; 
  }
}

class Song {
  constructor(title, artist) {
    this.title = title;
    this.artist = artist;
  }
  playSong() {
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast {
  constructor(title, host) {
    this.title = title;
    this.host = host;
  }
  playPodcast() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3")
];

playlist.forEach(item => {
  if (item instanceof Song) {
    console.log(item.playSong());
  } else if (item instanceof Podcast) {
    console.log(item.playPodcast());
  } else {
    console.log(item.play());
  }
});
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2

### Inheritance and Polymorphism
To make this code use ***inheritance*** and ***polymorphism***, I would have the `Song` and `Podcast` classes **extend** the `Media` class. Each subclass would still have its own constructor but override the `play()` method instead of making new ones like `playSong()` or `playPodcast()`. That way, all media types share the same method name but act differently based on what they are.
#### Example:
```js
class Song extends Media {
  constructor(title, artist) {
    super(title);
    this.artist = artist;
  }
  play() {
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast extends Media {
  constructor(title, host) {
    super(title);
    this.host = host;
  }
  play() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}
```
#### Simplified loop:
```js
playlist.forEach(item => console.log(item.play()));
```

Now, we don’t need `if` or `else` statements, because each class knows how to play itself.
If we added a new `Video` class, we’d just make it extend `Media` and add its own `play()` method. With the new design, we wouldn’t have to touch the loop at all, it would just work. In the old version, we’d have to add another `if` statement every time we made a new media type.

