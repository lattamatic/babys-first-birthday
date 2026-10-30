/*
  EDIT ME — this is the only file you should need to touch to update the site's text and photos.

  To change a photo in the story: put the image in /images/story, then change
  `image` on that chapter. `focus` says which part of the photo stays in frame
  when it's cropped to a portrait card ("50% 0%" = keep the top, "50% 100%" =
  keep the bottom).
*/

const CONTENT = {
  party: {
    date: "Sunday, 18 October 2026",
    location: "Massy",
    note: "Thank you for celebrating Bhuvi's first birthday with us. Having you there made it perfect.",
  },

  aboutBlurb:
    "Ask anyone who's met her — she's the happiest, friendliest baby around. " +
    "A smile for every stranger, a wave for every dog, and giggles that make " +
    "a hard day instantly better. This year has been a joy, and we can't wait " +
    "to celebrate her with the people who've loved her along the way.",

  hero: {
    script: "Bhuvi Tara",  // the big handwritten name
    caps: "Turns one",     // the small capitals line under it
    image: "images/hero-party.jpg",
    focus: "50% 0%",
    alt: "Bhuvi Tara in a pink tulle dress with rosettes and fairy wings, sitting on the floor at her party and looking at the camera.",
  },

  // One chapter per photo, in order. `month` 0 = newborn, 12 = her first birthday.
  story: {
    title: "Her First Year, Month by Month",
    subtitle: "From her very first day to her first birthday. Tap a face to jump to that month.",
    chapters: [
      {
        month: 0,
        title: "Hello, world",
        image: "images/story/month-00.jpg",
        focus: "50% 35%",
        alt: "Newborn in a pink knit hat, swaddled in a star-print sleep sack, one hand tucked under her chin.",
      },
      {
        month: 1,
        title: "Wide-eyed in purple silk",
        image: "images/story/month-01.jpg",
        focus: "50% 0%",
        alt: "Baby in a purple silk dress with gold borders and a ruffled purple bonnet, looking wide-eyed at the camera.",
      },
      {
        month: 2,
        title: "Lace, legs and a little sign",
        image: "images/story/month-02.jpg",
        focus: "50% 60%",
        alt: "Baby in a cream lace outfit and headband lying on a white blanket beside a wooden '2 months' sign.",
      },
      {
        month: 3,
        title: "Bonjour, Paris",
        image: "images/story/month-03.jpg",
        focus: "50% 0%",
        alt: "Baby in a pink pom-pom hat and white fleece coat with the Eiffel Tower behind her.",
      },
      {
        month: 4,
        title: "The first big smiles",
        image: "images/story/month-04.jpg",
        focus: "50% 0%",
        alt: "Baby grinning in a yellow bonnet and pink bunny-print top, sitting on a lap.",
      },
      {
        month: 5,
        title: "Silk, gold and big dark eyes",
        image: "images/story/month-05.jpg",
        focus: "50% 0%",
        alt: "Close-up of baby in a purple silk top and red silk skirt, held in someone's hands.",
      },
      {
        month: 6,
        title: "A balloon party for one",
        image: "images/story/month-06.jpg",
        focus: "50% 30%",
        alt: "Baby in a black dress with a gold flower, laughing while lying among white and blue balloons.",
      },
      {
        month: 7,
        title: "Sitting up like a pro",
        image: "images/story/month-07.jpg",
        focus: "50% 60%",
        alt: "Baby sitting up in a purple sparkly tutu dress with a wooden '7 months' sign, in front of a coral backdrop.",
      },
      {
        month: 8,
        title: "Her little princess moment",
        image: "images/story/month-08.jpg",
        focus: "50% 40%",
        alt: "Baby sitting on the floor in a cream tulle dress with a white flower headband.",
      },
      {
        month: 9,
        title: "Standing on her own two feet",
        image: "images/story/month-09.jpg",
        focus: "50% 30%",
        alt: "Baby standing in an orange ikat dress with a canvas bag over her shoulder, with an adult's hands waving behind her.",
      },
      {
        month: 10,
        title: "Making a splash",
        image: "images/story/month-10.jpg",
        focus: "50% 10%",
        alt: "Baby grinning in a black swim cap and orange fruit-print swimsuit, held up by two adult hands at a pool.",
      },
      {
        month: 11,
        title: "Playground adventures",
        image: "images/story/month-11.jpg",
        focus: "50% 70%",
        alt: "Baby in a pink jacket riding a green spring toy in a playground, smiling at the camera.",
      },
      {
        month: 12,
        featured: true, // shown large, full width, after the other months
        title: "One whole year",
        image: "images/story/year-1.jpg",
        alt: "Bhuvi Tara sitting in a pink high chair in front of her birthday backdrop: pastel and unicorn balloons, an 'It's My Birthday' banner, twelve monthly photos on the wall, and a giant gold number 1.",
      },
    ],
  },

  /*
    Party photos: a shared Google Drive folder. Guests add photos there and the
    folder is shown on photos.html. `folderId` is the part of the folder's link
    after /folders/. The folder must be shared as "Anyone with the link".
  */
  photos: {
    title: "Party photos",
    intro:
      "Thank you for celebrating with us! If you took photos or videos at the party, " +
      "please add them to our shared album, and enjoy everyone else's below.",
    folderId: "1rTpV8HjhA4-rEYYdnIDa5WGuLX7RvVCg",
    // The Apps Script web app that lists the folder (see README).
    endpoint: "https://script.google.com/macros/s/AKfycbyyYdCZo24ox7rKOlNXtHLQWIXhw5NHYoQRsmmK7_IlLYlYW7RrkG22u9iDv8qOUPOv2g/exec",
  },
};
