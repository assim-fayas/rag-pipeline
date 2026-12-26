import client from "./qdranrtclient.ts";



await client.createCollection("quotes", {
    vectors: { size: 384, distance: "Cosine" },
});



const quotes = [
  [
    "Be yourself; everyone else is already taken.",
    "Oscar Wilde"
  ],
  [
    "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
    "Marilyn Monroe"
  ],
  [
    "So many books, so little time.",
    "Frank Zappa"
  ],
  [
    "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
    "Albert Einstein"
  ],
  [
    "A room without books is like a body without a soul.",
    "Marcus Tullius Cicero"
  ],
  [
    "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",
    "Bernard M. Baruch"
  ],
  [
    "You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.",
    "William W. Purkey"
  ],
  [
    "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
    "Dr. Seuss"
  ],
  [
    "You only live once, but if you do it right, once is enough.",
    "Mae West"
  ],
  [
    "Be the change that you wish to see in the world.",
    "Mahatma Gandhi"
  ],
  [
    "In three words I can sum up everything I've learned about life: it goes on.",
    "Robert Frost"
  ],
  [
    "If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.” ― Harry Potter and the Goblet of Fire",
    "J.K. Rowling"
  ],
  [
    "Don’t walk in front of me… I may not followDon’t walk behind me… I may not leadWalk beside me… just be my friend",
    "Albert Camus"
  ],
  [
    "If you tell the truth, you don't have to remember anything.",
    "Mark Twain"
  ],
  [
    "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    "Maya Angelou"
  ],
  [
    "Friendship ... is born at the moment when one man says to another \"What! You too? I thought that no one but myself . . .” ― The Four Loves",
    "C.S. Lewis"
  ],
  [
    "To live is the rarest thing in the world. Most people exist, that is all.",
    "Oscar Wilde"
  ],
  [
    "A friend is someone who knows all about you and still loves you.",
    "Elbert Hubbard"
  ],
  [
    "Always forgive your enemies; nothing annoys them so much.",
    "Oscar Wilde"
  ],
  [
    "Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.” ― A Testament of Hope: The Essential Writings and Speeches",
    "Martin Luther King Jr."
  ],
  [
    "Live as if you were to die tomorrow. Learn as if you were to live forever.",
    "Mahatma Gandhi"
  ],
  [
    "We accept the love we think we deserve.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "Without music, life would be a mistake.” ― Twilight of the Idols",
    "Friedrich Nietzsche"
  ],
  [
    "I am so clever that sometimes I don't understand a single word of what I am saying.” ― The Happy Prince and Other Stories",
    "Oscar Wilde"
  ],
  [
    "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    "Ralph Waldo Emerson"
  ],
  [
    "Here's to the crazy ones. The misfits. The rebels. The troublemakers. The round pegs in the square holes. The ones who see things differently. They're not fond of rules. And they have no respect for the status quo. You can quote them, disagree with them, glorify or vilify them. About the only thing you can't do is ignore them. Because they change things. They push the human race forward. And while some may see them as the crazy ones, we see genius. Because the people who are crazy enough to think they can change the world, are the ones who do.",
    "Steve Jobs"
  ],
  [
    "Insanity is doing the same thing, over and over again, but expecting different results.",
    "Narcotics Anonymous"
  ],
  [
    "It is better to be hated for what you are than to be loved for what you are not.” ― Autumn Leaves",
    "Andre Gide"
  ],
  [
    "I believe that everything happens for a reason. People change so that you can learn to let go, things go wrong so that you appreciate them when they're right, you believe lies so you eventually learn to trust no one but yourself, and sometimes good things fall apart so better things can fall together.",
    "Marilyn Monroe"
  ],
  [
    "Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do. So throw off the bowlines. Sail away from the safe harbor. Catch the trade winds in your sails. Explore. Dream. Discover.” ― P.S. I Love You",
    "H. Jackson Brown Jr."
  ],
  [
    "All that is gold does not glitter,Not all those who wander are lost;The old that is strong does not wither,Deep roots are not reached by the frost.From the ashes a fire shall be woken,A light from the shadows shall spring;Renewed shall be blade that was broken,The crownless again shall be king.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "Only once in your life, I truly believe, you find someone who can completely turn your world around. You tell them things that you’ve never shared with another soul and they absorb everything you say and actually want to hear more. You share hopes for the future, dreams that will never come true, goals that were never achieved and the many disappointments life has thrown at you. When something wonderful happens, you can’t wait to tell them about it, knowing they will share in your excitement. They are not embarrassed to cry with you when you are hurting or laugh with you when you make a fool of yourself. Never do they hurt your feelings or make you feel like you are not good enough, but rather they build you up and show you the things about yourself that make you special and even beautiful. There is never any pressure, jealousy or competition but only a quiet calmness when they are around. You can be yourself and not worry about what they will think of you because they love you for who you are. The things that seem insignificant to most people such as a note, song or walk become invaluable treasures kept safe in your heart to cherish forever. Memories of your childhood come back and are so clear and vivid it’s like being young again. Colours seem brighter and more brilliant. Laughter seems part of daily life where before it was infrequent or didn’t exist at all. A phone call or two during the day helps to get you through a long day’s work and always brings a smile to your face. In their presence, there’s no need for continuous conversation, but you find you’re quite content in just having them nearby. Things that never interested you before become fascinating because you know they are important to this person who is so special to you. You think of this person on every occasion and in everything you do. Simple things bring them to mind like a pale blue sky, gentle wind or even a storm cloud on the horizon. You open your heart knowing that there’s a chance it may be broken one day and in opening your heart, you experience a love and joy that you never dreamed possible. You find that being vulnerable is the only way to allow your heart to feel true pleasure that’s so real it scares you. You find strength in knowing you have a true friend and possibly a soul mate who will remain loyal to the end. Life seems completely different, exciting and worthwhile. Your only hope and security is in knowing that they are a part of your life.",
    "Bob Marley"
  ],
  [
    "The person, be it gentleman or lady, who has not pleasure in a good novel, must be intolerably stupid.” ― Northanger Abbey",
    "Jane Austen"
  ],
  [
    "It is our choices, Harry, that show what we truly are, far more than our abilities.” ― Harry Potter and the Chamber of Secrets",
    "J.K. Rowling"
  ],
  [
    "Imperfection is beauty, madness is genius and it's better to be absolutely ridiculous than absolutely boring.",
    "Marilyn Monroe"
  ],
  [
    "There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.",
    "Albert Einstein"
  ],
  [
    "It does not do to dwell on dreams and forget to live.” ― Harry Potter and the Sorcerer's Stone",
    "J.K. Rowling"
  ],
  [
    "Good friends, good books, and a sleepy conscience: this is the ideal life.",
    "Mark Twain"
  ],
  [
    "As he read, I fell in love the way you fall asleep: slowly, and then all at once.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "We are all in the gutter, but some of us are looking at the stars.” ― Lady Windermere's Fan",
    "Oscar Wilde"
  ],
  [
    "The fool doth think he is wise, but the wise man knows himself to be a fool.” ― As You Like It",
    "William Shakespeare"
  ],
  [
    "Fairy tales are more than true: not because they tell us that dragons exist, but because they tell us that dragons can be beaten.” ― Coraline",
    "Neil Gaiman"
  ],
  [
    "It is better to remain silent at the risk of being thought a fool, than to talk and remove all doubt of it.” ― Mrs. Goose, Her Book",
    "Maurice Switzer"
  ],
  [
    "Whenever you find yourself on the side of the majority, it is time to reform (or pause and reflect).",
    "Mark Twain"
  ],
  [
    "Life is what happens to us while we are making other plans.",
    "Allen Saunders"
  ],
  [
    "Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.",
    "Bill Keane"
  ],
  [
    "It is not a lack of love, but a lack of friendship that makes unhappy marriages.",
    "Friedrich Nietzsche"
  ],
  [
    "I have not failed. I've just found 10,000 ways that won't work.",
    "Thomas A. Edison"
  ],
  [
    "The opposite of love is not hate, it's indifference. The opposite of art is not ugliness, it's indifference. The opposite of faith is not heresy, it's indifference. And the opposite of life is not death, it's indifference.",
    "Elie Wiesel"
  ],
  [
    "The man who does not read has no advantage over the man who cannot read.",
    "Mark Twain"
  ],
  [
    "A woman is like a tea bag; you never know how strong it is until it's in hot water.",
    "Eleanor Roosevelt"
  ],
  [
    "I love you without knowing how, or when, or from where. I love you simply, without problems or pride: I love you in this way because I do not know any other way of loving but this, in which there is no I or you, so intimate that your hand upon my chest is my hand, so intimate that when I fall asleep your eyes close.” ― 100 Love Sonnets",
    "Pablo Neruda"
  ],
  [
    "I may not have gone where I intended to go, but I think I have ended up where I needed to be.” ― The Long Dark Tea-Time of the Soul",
    "Douglas Adams"
  ],
  [
    "Outside of a dog, a book is man's best friend. Inside of a dog it's too dark to read.” ― The Essential Groucho: Writings For By And About Groucho Marx",
    "Groucho Marx"
  ],
  [
    "I am enough of an artist to draw freely upon my imagination. Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world.",
    "Albert Einstein"
  ],
  [
    "I solemnly swear that I am up to no good.” ― Harry Potter and the Prisoner of Azkaban",
    "J.K. Rowling"
  ],
  [
    "Love all, trust a few,Do wrong to none: be able for thine enemyRather in power than use; and keep thy friendUnder thy own life's key: be check'd for silence,But never tax'd for speech.” ― All's Well That Ends Well",
    "William Shakespeare"
  ],
  [
    "I like nonsense, it wakes up the brain cells. Fantasy is a necessary ingredient in living.",
    "Dr. Seuss"
  ],
  [
    "Have you ever been in love? Horrible isn't it? It makes you so vulnerable. It opens your chest and it opens up your heart and it means that someone can get inside you and mess you up.” ― The Sandman, Vol. 9: The Kindly Ones",
    "Neil Gaiman"
  ],
  [
    "A reader lives a thousand lives before he dies, said Jojen. The man who never reads lives only one.” ― A Dance with Dragons",
    "George R.R. Martin"
  ],
  [
    "A day without sunshine is like, you know, night.",
    "Steve Martin"
  ],
  [
    "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
    "Lao Tzu"
  ],
  [
    "Never put off till tomorrow what may be done day after tomorrow just as well.",
    "Mark Twain"
  ],
  [
    "The Paradoxical Commandments People are illogical, unreasonable, and self-centered.Love them anyway.If you do good, people will accuse you of selfish ulterior motives.Do good anyway.If you are successful, you will win false friends and true enemies.Succeed anyway.The good you do today will be forgotten tomorrow.Do good anyway.Honesty and frankness make you vulnerable.Be honest and frank anyway.The biggest men and women with the biggest ideas can be shot down by the smallest men and women with the smallest minds.Think big anyway.People favor underdogs but follow only top dogs.Fight for a few underdogs anyway.What you spend years building may be destroyed overnight.Build anyway.People really need help but may attack you if you do help them.Help people anyway.Give the world the best you have and you'll get kicked in the teeth.Give the world the best you have anyway.” ― The Silent Revolution: Dynamic Leadership in the Student Council",
    "Kent M. Keith"
  ],
  [
    "That which does not kill us makes us stronger.",
    "Friedrich Nietzsche"
  ],
  [
    "It is never too late to be what you might have been.",
    "George Eliot"
  ],
  [
    "You have brains in your head. You have feet in your shoes. You can steer yourself any direction you choose. You're on your own. And you know what you know. And YOU are the one who'll decide where to go...” ― Oh, the Places You’ll Go!",
    "Dr. Seuss"
  ],
  [
    "For every minute you are angry you lose sixty seconds of happiness.",
    "Ralph Waldo Emerson"
  ],
  [
    "This life is what you make it. No matter what, you're going to mess up sometimes, it's a universal truth. But the good part is you get to decide how you're going to mess it up. Girls will be your friends - they'll act like it anyway. But just remember, some come, some go. The ones that stay with you through everything - they're your true best friends. Don't let go of them. Also remember, sisters make the best friends in the world. As for lovers, well, they'll come and go too. And baby, I hate to say it, most of them - actually pretty much all of them are going to break your heart, but you can't give up because if you give up, you'll never find your soulmate. You'll never find that half who makes you whole and that goes for everything. Just because you fail once, doesn't mean you're gonna fail at everything. Keep trying, hold on, and always, always, always believe in yourself, because if you don't, then who will, sweetie? So keep your head high, keep your chin up, and most importantly, keep smiling, because life's a beautiful thing and there's so much to smile about.",
    "Marilyn Monroe"
  ],
  [
    "I love deadlines. I love the whooshing noise they make as they go by.” ― The Salmon of Doubt: Hitchhiking the Galaxy One Last Time",
    "Douglas Adams"
  ],
  [
    "It takes a great deal of bravery to stand up to our enemies, but just as much to stand up to our friends.” ― Harry Potter and the Sorcerer's Stone",
    "J.K. Rowling"
  ],
  [
    "I'm not upset that you lied to me, I'm upset that from now on I can't believe you.",
    "Friedrich Nietzsche"
  ],
  [
    "There is no greater agony than bearing an untold story inside you.” ― I Know Why the Caged Bird Sings",
    "Maya Angelou"
  ],
  [
    "If you judge people, you have no time to love them.",
    "Mother Teresa"
  ],
  [
    "If you only read the books that everyone else is reading, you can only think what everyone else is thinking.” ― Norwegian Wood",
    "Haruki Murakami"
  ],
  [
    "If you can't explain it to a six year old, you don't understand it yourself.",
    "Albert Einstein"
  ],
  [
    "There is never a time or place for true love. It happens accidentally, in a heartbeat, in a single flashing, throbbing moment.” ― The Truth About Forever",
    "Sarah Dessen"
  ],
  [
    "Love is that condition in which the happiness of another person is essential to your own.” ― Stranger in a Strange Land",
    "Robert A. Heinlein"
  ],
  [
    "Anyone who thinks sitting in church can make you a Christian must also think that sitting in a garage can make you a car.",
    "Garrison Keillor"
  ],
  [
    "Everything you can imagine is real.",
    "Pablo Picasso"
  ],
  [
    "I have always imagined that Paradise will be a kind of library.",
    "Jorge Luis Borges"
  ],
  [
    "You love me. Real or not real?\"I tell him, \"Real.” ― Mockingjay",
    "Suzanne Collins"
  ],
  [
    "We don't see things as they are, we see them as we are.",
    "Anaïs Nin"
  ],
  [
    "Women and cats will do as they please, and men and dogs should relax and get used to the idea.",
    "Robert A. Heinlein"
  ],
  [
    "You may not be her first, her last, or her only. She loved before she may love again. But if she loves you now, what else matters? She's not perfect—you aren't either, and the two of you may never be perfect together but if she can make you laugh, cause you to think twice, and admit to being human and making mistakes, hold onto her and give her the most you can. She may not be thinking about you every second of the day, but she will give you a part of her that she knows you can break—her heart. So don't hurt her, don't change her, don't analyze and don't expect more than she can give. Smile when she makes you happy, let her know when she makes you mad, and miss her when she's not there.",
    "Bob Marley"
  ],
  [
    "Sometimes the questions are complicated and the answers are simple.",
    "Dr. Seuss"
  ],
  [
    "You can never get a cup of tea large enough or a book long enough to suit me.",
    "C.S. Lewis"
  ],
  [
    "Never trust anyone who has not brought a book with them.” ― Horseradish: Bitter Truths You Can't Avoid",
    "Lemony Snicket"
  ],
  [
    "Life isn't about finding yourself. Life is about creating yourself.",
    "George Bernard Shaw"
  ],
  [
    "We read to know we're not alone.” ― Shadowlands: A Play",
    "William Nicholson"
  ],
  [
    "Sometimes, you read a book and it fills you with this weird evangelical zeal, and you become convinced that the shattered world will never be put back together unless and until all living humans read the book.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "All you need is love. But a little chocolate now and then doesn't hurt.",
    "Charles M. Schulz"
  ],
  [
    "Beauty is in the eye of the beholder and it may be necessary from time to time to give a stupid or misinformed beholder a black eye.",
    "Jim Henson"
  ],
  [
    "Of course it is happening inside your head, Harry, but why on earth should that mean that it is not real?” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "Today you are You, that is truer than true. There is no one alive who is Youer than You.” ― Happy Birthday to You!",
    "Dr. Seuss"
  ],
  [
    "I'm not afraid of death; I just don't want to be there when it happens.",
    "Woody Allen"
  ],
  [
    "If one cannot enjoy reading a book over and over again, there is no use in reading it at all.",
    "Oscar Wilde"
  ],
  [
    "To the well-organized mind, death is but the next great adventure.” ― Harry Potter and the Sorcerer's Stone",
    "J.K. Rowling"
  ],
  [
    "If you want your children to be intelligent, read them fairy tales. If you want them to be more intelligent, read them more fairy tales.",
    "Albert Einstein"
  ],
  [
    "It is impossible to live without failing at something, unless you live so cautiously that you might as well not have lived at all—in which case, you fail by default.",
    "J.K. Rowling"
  ],
  [
    "I'm in love with you,\" he said quietly.\"Augustus,\" I said.\"I am,\" he said. He was staring at me, and I could see the corners of his eyes crinkling. \"I'm in love with you, and I'm not in the business of denying myself the simple pleasure of saying true things. I'm in love with you, and I know that love is just a shout into the void, and that oblivion is inevitable, and that we're all doomed and that there will come a day when all our labor has been returned to dust, and I know the sun will swallow the only earth we'll ever have, and I am in love with you.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Logic will get you from A to Z; imagination will get you everywhere.",
    "Albert Einstein"
  ],
  [
    "I am nothing special, of this I am sure. I am a common man with common thoughts and I've led a common life. There are no monuments dedicated to me and my name will soon be forgotten, but I've loved another with all my heart and soul, and to me, this has always been enough..” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "The truth is, everyone is going to hurt you. You just got to find the ones worth suffering for.",
    "Bob Marley"
  ],
  [
    "Whenever I feel the need to exercise, I lie down until it goes away.",
    "Paul Terry"
  ],
  [
    "Sometimes people are beautiful.Not in looks.Not in what they say.Just in what they are.” ― I Am the Messenger",
    "Markus Zusak"
  ],
  [
    "Love looks not with the eyes, but with the mind; And therefore is wing'd Cupid painted blind. Nor hath love's mind of any judgment taste; Wings and no eyes figure unheedy haste: And therefore is love said to be a child, Because in choice he is so oft beguil'd.” ― A Midsummer Night’s Dream",
    "William Shakespeare"
  ],
  [
    "Have you fallen in love with the wrong person yet?'Jace said, \"Unfortunately, Lady of the Haven, my one true love remains myself.\"...\"At least,\" she said, \"you don't have to worry about rejection, Jace Wayland.\"\"Not necessarily. I turn myself down occasionally, just to keep it interesting.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "You don't get to choose if you get hurt in this world...but you do have some say in who hurts you. I like my choices.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Do what you can, with what you have, where you are.",
    "Theodore Roosevelt"
  ],
  [
    "Folks are usually about as happy as they make their minds up to be.",
    "Abraham Lincoln"
  ],
  [
    "The more that you read, the more things you will know. The more that you learn, the more places you'll go.” ― I Can Read with My Eyes Shut!",
    "Dr. Seuss"
  ],
  [
    "There is no friend as loyal as a book.",
    "Ernest Hemingway"
  ],
  [
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Winston S. Churchill"
  ],
  [
    "The story so far:In the beginning the Universe was created.This has made a lot of people very angry and been widely regarded as a bad move.” ― The Restaurant at the End of the Universe",
    "Douglas Adams"
  ],
  [
    "There is nothing I would not do for those who are really my friends. I have no notion of loving people by halves, it is not my nature.” ― Northanger Abbey",
    "Jane Austen"
  ],
  [
    "One good thing about music, when it hits you, you feel no pain.",
    "Bob Marley"
  ],
  [
    "I find television very educating. Every time somebody turns on the set, I go into the other room and read a book.",
    "Groucho Marx"
  ],
  [
    "So, this is my life. And I want you to know that I am both happy and sad and I'm still trying to figure out how that could be.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "Love is like the wind, you can't see it but you can feel it.” ― A Walk to Remember",
    "Nicholas Sparks"
  ],
  [
    "When one door of happiness closes, another opens; but often we look so long at the closed door that we do not see the one which has been opened for us.",
    "Helen Keller"
  ],
  [
    "Not all of us can do great things. But we can do small things with great love.",
    "Mother Teresa"
  ],
  [
    "Listen to the mustn'ts, child. Listen to the don'ts. Listen to the shouldn'ts, the impossibles, the won'ts. Listen to the never haves, then listen close to me... Anything can happen, child. Anything can be.",
    "Shel Silverstein"
  ],
  [
    "Life is like riding a bicycle. To keep your balance, you must keep moving.",
    "Albert Einstein"
  ],
  [
    "Some people never go crazy. What truly horrible lives they must lead.",
    "Charles Bukowski"
  ],
  [
    "You don't love someone because they're perfect, you love them in spite of the fact that they're not.” ― My Sister's Keeper",
    "Jodi Picoult"
  ],
  [
    "Love never dies a natural death. It dies because we don't know how to replenish its source. It dies of blindness and errors and betrayals. It dies of illness and wounds; it dies of weariness, of witherings, of tarnishings.",
    "Anais Nin"
  ],
  [
    "People think a soul mate is your perfect fit, and that's what everyone wants. But a true soul mate is a mirror, the person who shows you everything that is holding you back, the person who brings you to your own attention so you can change your life. A true soul mate is probably the most important person you'll ever meet, because they tear down your walls and smack you awake. But to live with a soul mate forever? Nah. Too painful. Soul mates, they come into your life just to reveal another layer of yourself to you, and then leave. A soul mates purpose is to shake you up, tear apart your ego a little bit, show you your obstacles and addictions, break your heart open so new light can get in, make you so desperate and out of control that you have to transform your life, then introduce you to your spiritual master...” ― Eat, Pray, Love",
    "Elizabeth Gilbert"
  ],
  [
    "What really knocks me out is a book that, when you're all done reading it, you wish the author that wrote it was a terrific friend of yours and you could call him up on the phone whenever you felt like it. That doesn't happen much, though.” ― The Catcher in the Rye",
    "J.D. Salinger"
  ],
  [
    "If you live to be a hundred, I want to live to be a hundred minus one day so I never have to live without you.” ― Pooh's Little Instruction Book",
    "Joan Powers"
  ],
  [
    "I wish it need not have happened in my time,\" said Frodo.\"So do I,\" said Gandalf, \"and so do all who live to see such times. But that is not for them to decide. All we have to decide is what to do with the time that is given us.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "Not all those who wander are lost.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "If I had a flower for every time I thought of you...I could walk through my garden forever.",
    "Alfred Tennyson"
  ],
  [
    "If you can make a woman laugh, you can make her do anything.",
    "Marilyn Monroe"
  ],
  [
    "It matters not what someone is born, but what they grow to be.” ― Harry Potter and the Goblet of Fire",
    "J.K. Rowling"
  ],
  [
    "We’re all a little weird. And life is a little weird. And when we find someone whose weirdness is compatible with ours, we join up with them and fall into mutually satisfying weirdness—and call it love—true love.” ― True Love",
    "Robert Fulghum"
  ],
  [
    "It is what you read when you don't have to that determines what you will be when you can't help it.",
    "Oscar Wilde"
  ],
  [
    "Saying 'I notice you're a nerd' is like saying, 'Hey, I notice that you'd rather be intelligent than be stupid, that you'd rather be thoughtful than be vapid, that you believe that there are things that matter more than the arrest record of Lindsay Lohan. Why is that?' In fact, it seems to me that most contemporary insults are pretty lame. Even 'lame' is kind of lame. Saying 'You're lame' is like saying 'You walk with a limp.' Yeah, whatever, so does 50 Cent, and he's done all right for himself.",
    "John Green"
  ],
  [
    "The difference between genius and stupidity is: genius has its limits.",
    "Alexandre Dumas-fils"
  ],
  [
    "The trouble with having an open mind, of course, is that people will insist on coming along and trying to put things in it.” ― Diggers",
    "Terry Pratchett"
  ],
  [
    "Do one thing every day that scares you.",
    "Eleanor Roosevelt"
  ],
  [
    "Reality continues to ruin my life.” ― The Complete Calvin and Hobbes",
    "Bill Watterson"
  ],
  [
    "I would venture to guess that Anon, who wrote so many poems without signing them, was often a woman.” ― A Room of One’s Own",
    "Virginia Woolf"
  ],
  [
    "Some infinities are bigger than other infinities.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "You don’t have a soul, Doctor. You are a soul. You have a body, temporarily.” ― A Canticle for Leibowitz",
    "Walter M. Miller Jr."
  ],
  [
    "One must always be careful of books,\" said Tessa, \"and what is inside them, for words have the power to change us.” ― Clockwork Angel",
    "Cassandra Clare"
  ],
  [
    "Things change. And friends leave. Life doesn't stop for anybody.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "Time you enjoy wasting is not wasted time.” ― Phrynette Married",
    "Marthe Troly-Curtin"
  ],
  [
    "I declare after all there is no enjoyment like reading! How much sooner one tires of any thing than of a book! -- When I have a house of my own, I shall be miserable if I have not an excellent library.” ― Pride and Prejudice",
    "Jane Austen"
  ],
  [
    "If there's a book that you want to read, but it hasn't been written yet, then you must write it.",
    "Toni Morrison"
  ],
  [
    "To love at all is to be vulnerable. Love anything and your heart will be wrung and possibly broken. If you want to make sure of keeping it intact you must give it to no one, not even an animal. Wrap it carefully round with hobbies and little luxuries; avoid all entanglements. Lock it up safe in the casket or coffin of your selfishness. But in that casket, safe, dark, motionless, airless, it will change. It will not be broken; it will become unbreakable, impenetrable, irredeemable. To love is to be vulnerable.” ― The Four Loves",
    "C.S. Lewis"
  ],
  [
    "I can never read all the books I want; I can never be all the people I want and live all the lives I want. I can never train myself in all the skills I want. And why do I want? I want to live and feel all the shades, tones and variations of mental and physical experience possible in my life. And I am horribly limited.” ― The Unabridged Journals of Sylvia Plath",
    "Sylvia Plath"
  ],
  [
    "There is no pretending,\" Jace said with absolute clarity. \"I love you, and I will love you until I die, and if there is life after that, I'll love you then.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "The books that the world calls immoral are books that show the world its own shame.” ― The Picture of Dorian Gray",
    "Oscar Wilde"
  ],
  [
    "Who are you to judge the life I live?I know I'm not perfect-and I don't live to be-but before you start pointing fingers...make sure you hands are clean!",
    "Bob Marley"
  ],
  [
    "And, when you want something, all the universe conspires in helping you to achieve it.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "The only way out of the labyrinth of suffering is to forgive.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "The real lover is the man who can thrill you by kissing your forehead or smiling into your eyes or just staring into space.",
    "Marilyn Monroe"
  ],
  [
    "When someone loves you, the way they talk about you is different. You feel safe and comfortable.” ― The Intern",
    "Jess C. Scott"
  ],
  [
    "Go to heaven for the climate and hell for the company.",
    "Benjamin Franklin Wade"
  ],
  [
    "The reason I talk to myself is because I’m the only one whose answers I accept.",
    "George Carlin"
  ],
  [
    "Piglet sidled up to Pooh from behind. \"Pooh!\" he whispered.\"Yes, Piglet?\"\"Nothing,\" said Piglet, taking Pooh's paw. \"I just wanted to be sure of you.” ― The House at Pooh Corner",
    "A.A. Milne"
  ],
  [
    "He's like a drug for you, Bella.” ― Eclipse",
    "Stephenie Meyer"
  ],
  [
    "Do not pity the dead, Harry. Pity the living, and, above all those who live without love.” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "There is nothing to writing. All you do is sit down at a typewriter and bleed.",
    "Ernest Hemingway"
  ],
  [
    "Dumbledore watched her fly away, and as her silvery glow faded he turned back to Snape, and his eyes were full of tears.\"After all this time?\"\"Always,\" said Snape.” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "A wise girl kisses but doesn't love, listens but doesn't believe, and leaves before she is left.",
    "Marilyn Monroe"
  ],
  [
    "You don’t forget the face of the person who was your last hope.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "You should date a girl who reads.Date a girl who reads. Date a girl who spends her money on books instead of clothes, who has problems with closet space because she has too many books. Date a girl who has a list of books she wants to read, who has had a library card since she was twelve.Find a girl who reads. You’ll know that she does because she will always have an unread book in her bag. She’s the one lovingly looking over the shelves in the bookstore, the one who quietly cries out when she has found the book she wants. You see that weird chick sniffing the pages of an old book in a secondhand book shop? That’s the reader. They can never resist smelling the pages, especially when they are yellow and worn.She’s the girl reading while waiting in that coffee shop down the street. If you take a peek at her mug, the non-dairy creamer is floating on top because she’s kind of engrossed already. Lost in a world of the author’s making. Sit down. She might give you a glare, as most girls who read do not like to be interrupted. Ask her if she likes the book.Buy her another cup of coffee.Let her know what you really think of Murakami. See if she got through the first chapter of Fellowship. Understand that if she says she understood James Joyce’s Ulysses she’s just saying that to sound intelligent. Ask her if she loves Alice or she would like to be Alice.It’s easy to date a girl who reads. Give her books for her birthday, for Christmas, for anniversaries. Give her the gift of words, in poetry and in song. Give her Neruda, Pound, Sexton, Cummings. Let her know that you understand that words are love. Understand that she knows the difference between books and reality but by god, she’s going to try to make her life a little like her favorite book. It will never be your fault if she does.She has to give it a shot somehow.Lie to her. If she understands syntax, she will understand your need to lie. Behind words are other things: motivation, value, nuance, dialogue. It will not be the end of the world.Fail her. Because a girl who reads knows that failure always leads up to the climax. Because girls who read understand that all things must come to end, but that you can always write a sequel. That you can begin again and again and still be the hero. That life is meant to have a villain or two.Why be frightened of everything that you are not? Girls who read understand that people, like characters, develop. Except in the Twilight series.If you find a girl who reads, keep her close. When you find her up at 2 AM clutching a book to her chest and weeping, make her a cup of tea and hold her. You may lose her for a couple of hours but she will always come back to you. She’ll talk as if the characters in the book are real, because for a while, they always are.You will propose on a hot air balloon. Or during a rock concert. Or very casually next time she’s sick. Over Skype.You will smile so hard you will wonder why your heart hasn’t burst and bled out all over your chest yet. You will write the story of your lives, have kids with strange names and even stranger tastes. She will introduce your children to the Cat in the Hat and Aslan, maybe in the same day. You will walk the winters of your old age together and she will recite Keats under her breath while you shake the snow off your boots.Date a girl who reads because you deserve it. You deserve a girl who can give you the most colorful life imaginable. If you can only give her monotony, and stale hours and half-baked proposals, then you’re better off alone. If you want the world and the worlds beyond it, date a girl who reads.Or better yet, date a girl who writes.",
    "Rosemarie Urquico"
  ],
  [
    "You may say I'm a dreamer, but I'm not the only one. I hope someday you'll join us. And the world will live as one.",
    "John Lennon"
  ],
  [
    "′Classic′ - a book which people praise and don't read.",
    "Mark Twain"
  ],
  [
    "I am good, but not an angel. I do sin, but I am not the devil. I am just a small girl in a big world trying to find someone to love.",
    "Marilyn Monroe"
  ],
  [
    "Finish each day and be done with it. You have done what you could. Some blunders and absurdities no doubt crept in; forget them as soon as you can. Tomorrow is a new day. You shall begin it serenely and with too high a spirit to be encumbered with your old nonsense.",
    "Ralph Waldo Emerson"
  ],
  [
    "I am free of all prejudice. I hate everyone equally.",
    "W.C. Fields"
  ],
  [
    "I've been making a list of the things they don't teach you at school. They don't teach you how to love somebody. They don't teach you how to be famous. They don't teach you how to be rich or how to be poor. They don't teach you how to walk away from someone you don't love any longer. They don't teach you how to know what's going on in someone else's mind. They don't teach you what to say to someone who's dying. They don't teach you anything worth knowing.” ― The Sandman, Vol. 9: The Kindly Ones",
    "Neil Gaiman"
  ],
  [
    "I love mankind ... it's people I can't stand!!",
    "Charles M. Schulz"
  ],
  [
    "He has achieved success who has lived well, laughed often, and loved much;Who has enjoyed the trust of pure women, the respect of intelligent men and the love of little children;Who has filled his niche and accomplished his task;Who has never lacked appreciation of Earth's beauty or failed to express it;Who has left the world better than he found it,Whether an improved poppy, a perfect poem, or a rescued soul;Who has always looked for the best in others and given them the best he had;Whose life was an inspiration;Whose memory a benediction.” ― More Heart Throbs Volume Two in Prose and Verse Dear to the American People And by them contributed as a Supplement to the original $10,000 Prize Book HEART THROBS",
    "Bessie Anderson Stanley"
  ],
  [
    "You never really understand a person until you consider things from his point of view... Until you climb inside of his skin and walk around in it.” ― To Kill a Mockingbird",
    "Harper Lee"
  ],
  [
    "Some day you will be old enough to start reading fairy tales again.",
    "C.S. Lewis"
  ],
  [
    "I have never let my schooling interfere with my education.",
    "Mark Twain"
  ],
  [
    "We are what we pretend to be, so we must be careful about what we pretend to be.” ― Mother Night",
    "Kurt Vonnegut"
  ],
  [
    "A lady's imagination is very rapid; it jumps from admiration to love, from love to matrimony in a moment.” ― Pride and Prejudice",
    "Jane Austen"
  ],
  [
    "Our deepest fear is not that we are inadequate. Our deepest fear is that we are powerful beyond measure. It is our light, not our darkness that most frightens us. We ask ourselves, 'Who am I to be brilliant, gorgeous, talented, fabulous?' Actually, who are you not to be? You are a child of God. Your playing small does not serve the world. There is nothing enlightened about shrinking so that other people won't feel insecure around you. We are all meant to shine, as children do. We were born to make manifest the glory of God that is within us. It's not just in some of us; it's in everyone. And as we let our own light shine, we unconsciously give other people permission to do the same. As we are liberated from our own fear, our presence automatically liberates others.” ― A Return to Love: Reflections on the Principles of \"A Course in Miracles",
    "Marianne Williamson"
  ],
  [
    "The marks humans leave are too often scars.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Remember, we're madly in love, so it's all right to kiss me anytime you feel like it.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "Books are a uniquely portable magic.” ― On Writing: A Memoir of the Craft",
    "Stephen King"
  ],
  [
    "And in that moment, I swear we were infinite.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "Anyone who has never made a mistake has never tried anything new.",
    "Albert Einstein"
  ],
  [
    "To die will be an awfully big adventure.” ― Peter Pan",
    "J.M. Barrie"
  ],
  [
    "The truth is rarely pure and never simple.” ― The Importance of Being Earnest",
    "Oscar Wilde"
  ],
  [
    "It’s no use going back to yesterday, because I was a different person then.",
    "Lewis Carroll"
  ],
  [
    "I'm the one that's got to die when it's time for me to die, so let me live my life the way I want to.” ― The Jimi Hendrix Experience - Axis: Bold as Love",
    "Jimi Hendrix"
  ],
  [
    "I must not fear. Fear is the mind-killer. Fear is the little-death that brings total obliteration. I will face my fear. I will permit it to pass over me and through me. And when it has gone past I will turn the inner eye to see its path. Where the fear has gone there will be nothing. Only I will remain.” ― Dune",
    "Frank Herbert"
  ],
  [
    "What a slut time is. She screws everybody.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "But better to get hurt by the truth than comforted with a lie.",
    "Khaled Hosseini"
  ],
  [
    "I believe in Christianity as I believe that the sun has risen: not only because I see it, but because by it I see everything else.",
    "C.S. Lewis"
  ],
  [
    "It takes courage to grow up and become who you really are.",
    "E.E. Cummings"
  ],
  [
    "You have to write the book that wants to be written. And if the book will be too difficult for grown-ups, then you write it for children.",
    "Madeleine L'Engle"
  ],
  [
    "So it's not gonna be easy. It's going to be really hard; we're gonna have to work at this everyday, but I want to do that because I want you. I want all of you, forever, everyday. You and me... everyday.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "The fear of death follows from the fear of life. A man who lives fully is prepared to die at any time.",
    "Mark Twain"
  ],
  [
    "... a mind needs books as a sword needs a whetstone, if it is to keep its edge.” ― A Game of Thrones",
    "George R.R. Martin"
  ],
  [
    "Memories warm you up from the inside. But they also tear you apart.” ― Kafka on the Shore",
    "Haruki Murakami"
  ],
  [
    "We believe in ordinary acts of bravery, in the courage that drives one person to stand up for another.” ― Divergent",
    "Veronica Roth"
  ],
  [
    "Perhaps one did not want to be loved so much as to be understood.” ― 1984",
    "George Orwell"
  ],
  [
    "There is nothing better than a friend, unless it is a friend with chocolate.",
    "Linda Grayson"
  ],
  [
    "Books are the ultimate Dumpees: put them down and they’ll wait for you forever; pay attention to them and they always love you back.” ― An Abundance of Katherines",
    "John Green"
  ],
  [
    "[Dean] “My dear fellow, who will let you?”[Roark] “That’s not the point. The point is, who will stop me?” ― The Fountainhead",
    "Ayn Rand"
  ],
  [
    "The truth.\" Dumbledore sighed. \"It is a beautiful and terrible thing, and should therefore be treated with great caution.” ― Harry Potter and the Sorcerer's Stone",
    "J.K. Rowling"
  ],
  [
    "Knowing yourself is the beginning of all wisdom.",
    "Aristotle"
  ],
  [
    "There are infinite numbers between 0 and 1. There's .1 and .12 and .112 and an infinite collection of others. Of course, there is a bigger infinite set of numbers between 0 and 2, or between 0 and a million. Some infinities are bigger than other infinities. A writer we used to like taught us that. There are days, many of them, when I resent the size of my unbounded set. I want more numbers than I'm likely to get, and God, I want more numbers for Augustus Waters than he got. But, Gus, my love, I cannot tell you how thankful I am for our little infinity. I wouldn't trade it for the world. You gave me a forever within the numbered days, and I'm grateful.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "A lie can travel half way around the world while the truth is putting on its shoes.",
    "Mark Twain"
  ],
  [
    "Never tell the truth to people who are not worthy of it.",
    "Mark Twain"
  ],
  [
    "I love you as certain dark things are to be loved, in secret, between the shadow and the soul.” ― 100 Love Sonnets",
    "Pablo Neruda"
  ],
  [
    "It's the possibility of having a dream come true that makes life interesting.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "Tis better to have loved and lostThan never to have loved at all.” ― In Memoriam",
    "Alfred Lord Tennyson"
  ],
  [
    "Remember, if the time should come when you have to make a choice between what is right and what is easy, remember what happened to a boy who was good, and kind, and brave, because he strayed across the path of Lord Voldemort. Remember Cedric Diggory.” ― Harry Potter and the Goblet of Fire",
    "J.K. Rowling"
  ],
  [
    "Only the very weak-minded refuse to be influenced by literature and poetry.” ― Clockwork Angel",
    "Cassandra Clare"
  ],
  [
    "Just when you think it can't get any worse, it can. And just when you think it can't get any better, it can.” ― At First Sight",
    "Nicholas Sparks"
  ],
  [
    "It's so hard to forget pain, but it's even harder to remember sweetness. We have no scar to show for happiness. We learn so little from peace.” ― Diary",
    "Chuck Palahniuk"
  ],
  [
    "The only true wisdom is in knowing you know nothing.",
    "Socrates"
  ],
  [
    "Be nice to nerds. You may end up working for them. We all could.” ― Dumbing Down Our Kids: Why American Children Feel Good About Themselves But Can't Read, Write or Add",
    "Charles J. Sykes"
  ],
  [
    "Be not afraid of greatness. Some are born great, some achieve greatness, and others have greatness thrust upon them.” ― Twelfth Night",
    "William Shakespeare"
  ],
  [
    "What you're supposed to do when you don't like a thing is change it. If you can't change it, change the way you think about it. Don't complain.” ― Wouldn't Take Nothing for My Journey Now",
    "Maya Angelou"
  ],
  [
    "I saw my life branching out before me like the green fig tree in the story. From the tip of every branch, like a fat purple fig, a wonderful future beckoned and winked. One fig was a husband and a happy home and children, and another fig was a famous poet and another fig was a brilliant professor, and another fig was Ee Gee, the amazing editor, and another fig was Europe and Africa and South America, and another fig was Constantin and Socrates and Attila and a pack of other lovers with queer names and offbeat professions, and another fig was an Olympic lady crew champion, and beyond and above these figs were many more figs I couldn't quite make out. I saw myself sitting in the crotch of this fig tree, starving to death, just because I couldn't make up my mind which of the figs I would choose. I wanted each and every one of them, but choosing one meant losing all the rest, and, as I sat there, unable to decide, the figs began to wrinkle and go black, and, one by one, they plopped to the ground at my feet.” ― The Bell Jar",
    "Sylvia Plath"
  ],
  [
    "Do you remember me telling you we are practicing non-verbal spells, Potter?\"\"Yes,\" said Harry stiffly.\"Yes, sir.\"\"There's no need to call me \"sir\" Professor.\"The words had escaped him before he knew what he was saying.” ― Harry Potter and the Half-Blood Prince",
    "J.K. Rowling"
  ],
  [
    "Happiness in intelligent people is the rarest thing I know.” ― The Garden of Eden",
    "Ernest Hemingway"
  ],
  [
    "He’s not perfect. You aren’t either, and the two of you will never be perfect. But if he can make you laugh at least once, causes you to think twice, and if he admits to being human and making mistakes, hold onto him and give him the most you can. He isn’t going to quote poetry, he’s not thinking about you every moment, but he will give you a part of him that he knows you could break. Don’t hurt him, don’t change him, and don’t expect for more than he can give. Don’t analyze. Smile when he makes you happy, yell when he makes you mad, and miss him when he’s not there. Love hard when there is love to be had. Because perfect guys don’t exist, but there’s always one guy that is perfect for you.",
    "Bob Marley"
  ],
  [
    "A day without laughter is a day wasted.",
    "Nicolas Chamfort"
  ],
  [
    "You can never be overdressed or overeducated.",
    "Oscar Wilde"
  ],
  [
    "Yes: I am a dreamer. For a dreamer is one who can only find his way by moonlight, and his punishment is that he sees the dawn before the rest of the world.” ― The Critic As Artist: With Some Remarks on the Importance of Doing Nothing and Discussing Everything",
    "Oscar Wilde"
  ],
  [
    "I became insane, with long intervals of horrible sanity.",
    "Edgar Allan Poe"
  ],
  [
    "A person's a person, no matter how small.” ― Horton Hears a Who!",
    "Dr. Seuss"
  ],
  [
    "Thomas Edison's last words were \"It's very beautiful over there\". I don't know where there is, but I believe it's somewhere, and I hope it's beautiful.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "When we honestly ask ourselves which person in our lives mean the most to us, we often find that it is those who, instead of giving advice, solutions, or cures, have chosen rather to share our pain and touch our wounds with a warm and tender hand. The friend who can be silent with us in a moment of despair or confusion, who can stay with us in an hour of grief and bereavement, who can tolerate not knowing, not curing, not healing and face with us the reality of our powerlessness, that is a friend who cares.” ― Out of Solitude: Three Meditations on the Christian Life | Fiftieth Anniversary Edition",
    "Henri Nouwen"
  ],
  [
    "You will never be happy if you continue to search for what happiness consists of. You will never live if you are looking for the meaning of life.",
    "Albert Camus"
  ],
  [
    "The saddest aspect of life right now is that science gathers knowledge faster than society gathers wisdom.",
    "Isaac Asimov"
  ],
  [
    "I am no bird; and no net ensnares me: I am a free human being with an independent will.” ― Jane Eyre",
    "Charlotte Brontë"
  ],
  [
    "It is one of the blessings of old friends that you can afford to be stupid with them.” ― Emerson in His Journals",
    "Ralph Waldo Emerson"
  ],
  [
    "The one you love and the one who loves you are never, ever the same person.” ― Invisible Monsters",
    "Chuck Palahniuk"
  ],
  [
    "Music expresses that which cannot be put into words and that which cannot remain silent",
    "Victor Hugo"
  ],
  [
    "Oh, I wouldn't mind, Hazel Grace. It would be a privilege to have my heart broken by you.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Numbing the pain for a while will make it worse when you finally feel it.” ― Harry Potter and the Goblet of Fire",
    "J.K. Rowling"
  ],
  [
    "I finally understood what true love meant...love meant that you care for another person's happiness more than your own, no matter how painful the choices you face might be.” ― Dear John",
    "Nicholas Sparks"
  ],
  [
    "Books are the quietest and most constant of friends; they are the most accessible and wisest of counselors, and the most patient of teachers.",
    "Charles W. Eliot"
  ],
  [
    "When adults say, \"Teenagers think they are invincible\" with that sly, stupid smile on their faces, they don't know how right they are. We need never be hopeless, because we can never be irreparably broken. We think that we are invincible because we are. We cannot be born, and we cannot die. Like all energy, we can only change shapes and sizes and manifestations. They forget that when they get old. They get scared of losing and failing. But that part of us greater than the sum of our parts cannot begin and cannot end, and so it cannot fail.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "Have you ever noticed how ‘What the hell’ is always the right decision to make?” ― Insignificance",
    "Terry Johnson"
  ],
  [
    "Those who don't believe in magic will never find it.",
    "Roald Dahl"
  ],
  [
    "Until I feared I would lose it, I never loved to read. One does not love breathing.” ― To Kill a Mockingbird",
    "Harper Lee"
  ],
  [
    "Be careful about reading health books. Some fine day you'll die of a misprint.",
    "Markus Herz"
  ],
  [
    "An eye for an eye will only make the whole world blind.",
    "Mahatma Gandhi"
  ],
  [
    "When we love, we always strive to become better than we are. When we strive to become better than we are, everything around us becomes better too.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "You can't live your life for other people. You've got to do what's right for you, even if it hurts some people you love.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "Jesus!\" Luke exclaimed.\"Actually, it's just me,\" said Simon. \"Although I've been told the resemblance is startling.",
    "Cassandra Clare"
  ],
  [
    "Just because you have the emotional range of a teaspoon doesn't mean we all have.” ― Harry Potter and the Order of the Phoenix",
    "J.K. Rowling"
  ],
  [
    "With great power... comes great need to take a nap. Wake me up later.” ― The Last Olympian",
    "Rick Riordan"
  ],
  [
    "He's more myself than I am. Whatever our souls are made of, his and mine are the same.” ― Wuthering Heights",
    "Emily Brontë"
  ],
  [
    "I speak to everyone in the same way, whether he is the garbage man or the president of the university.",
    "Albert Einstein"
  ],
  [
    "A children's story that can only be enjoyed by children is not a good children's story in the slightest.",
    "C.S. Lewis"
  ],
  [
    "How wonderful it is that nobody need wait a single moment before starting to improve the world.” ― Anne Frank's Tales from the Secret Annex: A Collection of Her Short Stories, Fables, and Lesser-Known Writings",
    "Anne Frank"
  ],
  [
    "Do you hate people?”“I don't hate them...I just feel better when they're not around.” ― Barfly",
    "Charles Bukowski"
  ],
  [
    "If you're gonna be two-faced at least make one of them pretty.",
    "Marilyn Monroe"
  ],
  [
    "I would rather walk with a friend in the dark, than alone in the light.",
    "Helen Keller"
  ],
  [
    "The truth will set you free, but first it will piss you off.” ― The Twelve Steps to Happiness: A Practical Handbook for Understanding and Working the Twelve Step Programs for Alcoholism, Codependency, Eating Disorders, and Other Addictions",
    "Joe Klaas"
  ],
  [
    "The Seven Social Sins are: Wealth without work. Pleasure without conscience. Knowledge without character. Commerce without morality. Science without humanity. Worship without sacrifice. Politics without principle.From a sermon given by Frederick Lewis Donaldson in Westminster Abbey, London, on March 20, 1925.",
    "Frederick Lewis Donaldson"
  ],
  [
    "Fate is like a strange, unpopular restaurant filled with odd little waiters who bring you things you never asked for and don't always like.",
    "Lemony Snicket"
  ],
  [
    "So I walked back to my room and collapsed on the bottom bunk, thinking that if people were rain, I was drizzle and she was a hurricane.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "A great book should leave you with many experiences, and slightly exhausted at the end. You live several lives while reading.” ― Conversations with William Styron",
    "William Styron"
  ],
  [
    "If you don't have time to read, you don't have the time (or the tools) to write. Simple as that.",
    "Stephen King"
  ],
  [
    "Creativity is knowing how to hide your sources",
    "C.E.M. Joad"
  ],
  [
    "To the people who look at the stars and wish, Rhys.\"Rhys clinked his glass against mine. “To the stars who listen— and the dreams that are answered.” ― A Court of Mist and Fury",
    "Sarah J. Maas"
  ],
  [
    "Give a man a fire and he's warm for a day, but set fire to him and he's warm for the rest of his life.” ― Jingo",
    "Terry Pratchett"
  ],
  [
    "I no longer believed in the idea of soul mates, or love at first sight. But I was beginning to believe that a very few times in your life, if you were lucky, you might meet someone who was exactly right for you. Not because he was perfect, or because you were, but because your combined flaws were arranged in a way that allowed two separate beings to hinge together.” ― Blue-Eyed Devil",
    "Lisa Kleypas"
  ],
  [
    "I wish I could freeze this moment, right here, right now and live in it forever.” ― Catching Fire",
    "Suzanne Collins"
  ],
  [
    "Never forget what you are, for surely the world will not. Make it your strength. Then it can never be your weakness. Armour yourself in it, and it will never be used to hurt you.” ― A Game of Thrones",
    "George R.R. Martin"
  ],
  [
    "So we beat on, boats against the current, borne back ceaselessly into the past.” ― The Great Gatsby",
    "F. Scott Fitzgerald"
  ],
  [
    "Lock up your libraries if you like; but there is no gate, no lock, no bolt that you can set upon the freedom of my mind.” ― A Room of One’s Own",
    "Virginia Woolf"
  ],
  [
    "If we find ourselves with a desire that nothing in this world can satisfy, the most probable explanation is that we were made for another world.",
    "C.S. Lewis"
  ],
  [
    "Keep away from people who try to belittle your ambitions. Small people always do that, but the really great make you feel that you, too, can become great.",
    "Mark Twain"
  ],
  [
    "Happiness is when what you think, what you say, and what you do are in harmony.",
    "Mahatma Gandhi"
  ],
  [
    "The statistics on sanity are that one out of every four people is suffering from a mental illness. Look at your 3 best friends. If they're ok, then it's you.",
    "Rita Mae Brown"
  ],
  [
    "One is loved because one is loved. No reason is needed for loving.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "Everyone thinks of changing the world, but no one thinks of changing himself.",
    "Leo Tolstoy"
  ],
  [
    "Is this the part where you start tearing off strips of your shirt to bind my wounds?\"\"If you wanted me to rip my clothes off, you should have just asked.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "Well-behaved women seldom make history.” ― Well-Behaved Women Seldom Make History",
    "Laurel Thatcher Ulrich"
  ],
  [
    "I don't know half of you half as well as I should like; and I like less than half of you half as well as you deserve.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "Life is an awful, ugly place to not have a best friend.” ― Someone Like You",
    "Sarah Dessen"
  ],
  [
    "In vain have I struggled. It will not do. My feelings will not be repressed. You must allow me to tell you how ardently I admire and love you.” ― Pride And Prejudice",
    "Jane Austen"
  ],
  [
    "Being a woman is a terribly difficult trade since it consists principally of dealings with men.” ― Chance",
    "Joseph Conrad"
  ],
  [
    "I don't want to be a man,\" said Jace. \"I want to be an angst-ridden teenager who can't confront his own inner demons and takes it out verbally on other people instead.\"\"Well,\" said Luke, \"you're doing a fantastic job.” ― City of Ashes",
    "Cassandra Clare"
  ],
  [
    "We're all human, aren't we? Every human life is worth the same, and worth saving.” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "The Road Not TakenTwo roads diverged in a yellow wood,And sorry I could not travel both And be one traveler, long I stood And looked down one as far as I could To where it bent in the undergrowth; Then took the other, as just as fair, And having perhaps the better claim, Because it was grassy and wanted wear; Though as for that the passing there Had worn them really about the same, And both that morning equally lay In leaves no step had trodden black. Oh, I kept the first for another day! Yet knowing how way leads on to way, I doubted if I should ever come back. I shall be telling this with a sigh Somewhere ages and ages hence: Two roads diverged in a wood, and I— I took the one less traveled by, And that has made all the difference.",
    "Robert Frost"
  ],
  [
    "Above all, don't lie to yourself. The man who lies to himself and listens to his own lie comes to a point that he cannot distinguish the truth within him, or around him, and so loses all respect for himself and for others. And having no respect he ceases to love.” ― The Brothers Karamazov",
    "Fyodor Dostoevsky"
  ],
  [
    "Every man has his secret sorrows which the world knows not; and often times we call a man cold when he is only sad.",
    "Henry Wadsworth Longfellow"
  ],
  [
    "And above all, watch with glittering eyes the whole world around you because the greatest secrets are always hidden in the most unlikely places. Those who don't believe in magic will never find it.",
    "Roald Dahl"
  ],
  [
    "Never love anyone who treats you like you're ordinary.",
    "Oscar Wilde"
  ],
  [
    "When I despair, I remember that all through history the way of truth and love have always won. There have been tyrants and murderers, and for a time, they can seem invincible, but in the end, they always fall. Think of it--always.",
    "Mahatma Gandhi"
  ],
  [
    "Perhaps all the dragons in our lives are princesses who are only waiting to see us act, just once, with beauty and courage. Perhaps everything that frightens us is, in its deepest essence, something helpless that wants our love.” ― Letters to a Young Poet",
    "Rainer Maria Rilke"
  ],
  [
    "I am not pretty. I am not beautiful. I am as radiant as the sun.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "There's nothing like deep breaths after laughing that hard. Nothing in the world like a sore stomach for the right reasons.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "The world is not a wish-granting factory.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "There is only one thing that makes a dream impossible to achieve: the fear of failure.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "Most people are other people. Their thoughts are someone else's opinions, their lives a mimicry, their passions a quotation.” ― De Profundis",
    "Oscar Wilde"
  ],
  [
    "It takes ten times as long to put yourself back together as it does to fall apart.” ― Mockingjay",
    "Suzanne Collins"
  ],
  [
    "I would die for you. But I won't live for you.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "We love the things we love for what they are.",
    "Robert Frost"
  ],
  [
    "Becoming fearless isn't the point. That's impossible. It's learning how to control your fear, and how to be free from it.” ― Divergent",
    "Veronica Roth"
  ],
  [
    "Let me tell you this: if you meet a loner, no matter what they tell you, it's not because they enjoy solitude. It's because they have tried to blend into the world before, and people continue to disappoint them.” ― My Sister's Keeper",
    "Jodi Picoult"
  ],
  [
    "It's the friends you can call up at 4 a.m. that matter.",
    "Marlene Dietrich"
  ],
  [
    "You don't have to burn books to destroy a culture. Just get people to stop reading them.",
    "Ray Bradbury"
  ],
  [
    "It's far better to be unhappy alone than unhappy with someone — so far.",
    "Marilyn Monroe"
  ],
  [
    "Sometimes you have to be apart from people you love, but that doesn't make you love them any less. Sometimes you love them more.” ― The Last Song",
    "Nicholas Sparks"
  ],
  [
    "If you don't know where you're going, any road'll take you there",
    "George Harrison"
  ],
  [
    "So, I love you because the entire universe conspired to help me find you.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "All God does is watch us and kill us when we get boring. We must never, ever be boring.” ― Invisible Monsters",
    "Chuck Palahniuk"
  ],
  [
    "Nothing is impossible, the word itself says 'I'm possible'!",
    "Audrey Hepburn"
  ],
  [
    "Never doubt that a small group of thoughtful, committed, citizens can change the world. Indeed, it is the only thing that ever has.",
    "Margaret Mead"
  ],
  [
    "You talk when you cease to be at peace with your thoughts.” ― The Prophet",
    "Kahlil Gibran"
  ],
  [
    "Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It is not rude, it is not self-seeking, it is not easily angered, it keeps no record of wrongs. Love does not delight in evil but rejoices with the truth. It always protects, always trusts, always hopes, always perseveres.” ― Holy Bible: New International Version",
    "Anonymous"
  ],
  [
    "Death ends a life, not a relationship.” ― Tuesdays with Morrie: An Old Man, a Young Man, and Life's Greatest Lesson",
    "Mitch Albom"
  ],
  [
    "You can love someone so much...But you can never love people as much as you can miss them.",
    "John Green"
  ],
  [
    "[...]the only people for me are the mad ones, the ones who are mad to live, mad to talk, mad to be saved, desirous of everything at the same time, the ones who never yawn or say a commonplace thing, but burn, burn, burn like fabulous yellow roman candles exploding like spiders across the stars and in the middle you see the blue centerlight pop and everybody goes “Awww!” ― On the Road",
    "Jack Kerouac"
  ],
  [
    "Do what you feel in your heart to be right – for you’ll be criticized anyway.",
    "Eleanor Roosevelt"
  ],
  [
    "Sometimes I can hear my bones straining under the weight of all the lives I'm not living.” ― Extremely Loud & Incredibly Close",
    "Jonathan Safran Foer"
  ],
  [
    "All we have to decide is what to do with the time that is given us.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "Never memorize something that you can look up.",
    "Albert Einstein"
  ],
  [
    "I can't give you a sure-fire formula for success, but I can give you a formula for failure: try to please everybody all the time.",
    "Herbert Bayard Swope"
  ],
  [
    "This life’s hard, but it’s harder if you’re stupid.” ― The Friends of Eddie Coyle",
    "George V. Higgins"
  ],
  [
    "I refuse to answer that question on the grounds that I don't know the answer",
    "Douglas Adams"
  ],
  [
    "In the depth of winter, I finally learned that within me there lay an invincible summer.",
    "Albert Camus"
  ],
  [
    "The Christian does not think God will love us because we are good, but that God will make us good because He loves us.",
    "C.S. Lewis"
  ],
  [
    "Love is needing someone. Love is putting up with someone's bad qualities because they somehow complete you.” ― This Lullaby",
    "Sarah Dessen"
  ],
  [
    "Hold fast to dreams,For if dreams dieLife is a broken-winged bird,That cannot fly.",
    "Langston Hughes"
  ],
  [
    "I carry your heart with me (I carry it in my heart)I am never without it (anywhereI go you go,my dear; and whatever is done by only me is your doing,my darling)I fear no fate (for you are my fate,my sweet)I want no world (for beautiful you are my world,my true)and it's you are whatever a moon has always meant and whatever a sun will always sing is youhere is the deepest secret nobody knows(here is the root of the root and the bud of the bud and the sky of the sky of a tree called life; which growshigher than the soul can hope or mind can hide)and this is the wonder that's keeping the stars apartI carry your heart (I carry it in my heart)",
    "E.E. Cummings"
  ],
  [
    "Who controls the past controls the future. Who controls the present controls the past.” ― 1984",
    "George Orwell"
  ],
  [
    "Count your age by friends, not years. Count your life by smiles, not tears.",
    "John Lennon"
  ],
  [
    "All that we see or seem is but a dream within a dream.",
    "Edgar Allan Poe"
  ],
  [
    "What is the point of being alive if you don't at least try to do something remarkable?” ― An Abundance of Katherines",
    "John Green"
  ],
  [
    "I like the night. Without the dark, we'd never see the stars.” ― Twilight",
    "Stephenie Meyer"
  ],
  [
    "Happiness is not something ready made. It comes from your own actions.",
    "Dalai Lama XIV"
  ],
  [
    "May your coming year be filled with magic and dreams and good madness. I hope you read some fine books and kiss someone who thinks you're wonderful, and don't forget to make some art -- write or draw or build or sing or live as only you can. And I hope, somewhere in the next year, you surprise yourself.",
    "Neil Gaiman"
  ],
  [
    "Maybe our favorite quotations say more about us than about the stories and people we're quoting.",
    "John Green"
  ],
  [
    "Libraries were full of ideas—perhaps the most dangerous and powerful of all weapons.” ― Throne of Glass",
    "Sarah J. Maas"
  ],
  [
    "You will always be fond of me. I represent to you all the sins you never had the courage to commit.” ― The Picture of Dorian Gray",
    "Oscar Wilde"
  ],
  [
    "Indifference and neglect often do much more damage than outright dislike.” ― Harry Potter and the Order of the Phoenix",
    "J.K. Rowling"
  ],
  [
    "And those who were seen dancing were thought to be insane by those who could not hear the music.",
    "Friedrich Nietzsche"
  ],
  [
    "What a treacherous thing to believe that a person is more than a person.” ― Paper Towns",
    "John Green"
  ],
  [
    "The only thing worse than a boy who hates you: a boy that loves you.” ― The Book Thief",
    "Markus Zusak"
  ],
  [
    "Sometimes you wake up. Sometimes the fall kills you. And sometimes, when you fall, you fly.” ― The Sandman, Vol. 6: Fables & Reflections",
    "Neil Gaiman"
  ],
  [
    "Man is the only creature who refuses to be what he is.",
    "Albert Camus"
  ],
  [
    "And once the storm is over, you won’t remember how you made it through, how you managed to survive. You won’t even be sure, whether the storm is really over. But one thing is certain. When you come out of the storm, you won’t be the same person who walked in. That’s what this storm’s all about.” ― Kafka on the Shore",
    "Haruki Murakami"
  ],
  [
    "So, I guess we are who we are for alot of reasons. And maybe we'll never know most of them. But even if we don't have the power to choose where we come from, we can still choose where we go from there. We can still do things. And we can try to feel okay about them.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "The weak can never forgive. Forgiveness is the attribute of the strong.” ― All Men Are Brothers: Autobiographical Reflections",
    "Mahatma Gandhi"
  ],
  [
    "Peace begins with a smile..",
    "Mother Teresa"
  ],
  [
    "Do not read, as children do, to amuse yourself, or like the ambitious, for the purpose of instruction. No, read in order to live.",
    "Gustave Flaubert"
  ],
  [
    "Wit beyond measure is man’s greatest treasure.” ― Harry Potter and the Order of the Phoenix",
    "J.K. Rowling"
  ],
  [
    "I hope she'll be a fool -- that's the best thing a girl can be in this world, a beautiful little fool.” ― The Great Gatsby",
    "F. Scott Fitzgerald"
  ],
  [
    "We are only as strong as we are united, as weak as we are divided.” ― Harry Potter and the Goblet of Fire",
    "J.K. Rowling"
  ],
  [
    "Imagining the future is a kind of nostalgia. (...) You spend your whole life stuck in the labyrinth, thinking about how you'll escape it one day, and how awesome it will be, and imagining that future keeps you going, but you never do it. You just use the future to escape the present.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "Friendship is unnecessary, like philosophy, like art.... It has no survival value; rather it is one of those things which give value to survival.” ― The Four Loves",
    "C.S. Lewis"
  ],
  [
    "You are my best friend as well as my lover, and I do not know which side of you I enjoy the most. I treasure each side, just as I have treasured our life together.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "I would always rather be happy than dignified.” ― Jane Eyre",
    "Charlotte Brontë"
  ],
  [
    "I could recognize him by touch alone, by smell; I would know him blind, by the way his breaths came and his feet struck the earth. I would know him in death, at the end of the world.” ― The Song of Achilles",
    "Madeline Miller"
  ],
  [
    "If you were half as funny as you think you are, you'd be twice as funny as you really are.” ― The Sacred Land",
    "H.N. Turteltaub"
  ],
  [
    "You are, and always have been, my dream.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "Facts do not cease to exist because they are ignored.” ― Complete Essays, Vol. II: 1926-1929",
    "Aldous Huxley"
  ],
  [
    "If more of us valued food and cheer and song above hoarded gold, it would be a merrier world.",
    "J.R.R. Tolkien"
  ],
  [
    "You're going to come across people in your life who will say all the right words at all the right times. But in the end, it's always their actions you should judge them by. It's actions, not words, that matter.” ― The Rescue",
    "Nicholas Sparks"
  ],
  [
    "Happy Hunger Games! And may the odds be ever in your favor.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "Is it true that you shouted at Professor Umbridge?\"\"Yes.\"\"You called her a liar?\"\"Yes.\"\"You told her He Who Must Not Be Named is back?\"\"Yes.\"\"Have a biscuit, Potter.” ― Harry Potter and the Order of the Phoenix",
    "J.K. Rowling"
  ],
  [
    "In a good bookroom you feel in some mysterious way that you are absorbing the wisdom contained in all the books through your skin, without even opening them.",
    "Mark Twain"
  ],
  [
    "Promise YourselfTo be so strong that nothingcan disturb your peace of mind.To talk health, happiness, and prosperityto every person you meet.To make all your friends feelthat there is something in themTo look at the sunny side of everythingand make your optimism come true.To think only the best, to work only for the best,and to expect only the best.To be just as enthusiastic about the success of othersas you are about your own.To forget the mistakes of the pastand press on to the greater achievements of the future.To wear a cheerful countenance at all timesand give every living creature you meet a smile.To give so much time to the improvement of yourselfthat you have no time to criticize others.To be too large for worry, too noble for anger, too strong for fear,and too happy to permit the presence of trouble.To think well of yourself and to proclaim this fact to the world,not in loud words but great deeds.To live in faith that the whole world is on your sideso long as you are true to the best that is in you.” ― Your Forces and How to Use Them",
    "Christian D. Larson"
  ],
  [
    "May you live every day of your life.",
    "Jonathan Swift"
  ],
  [
    "We came to see Jace. Is he alright?\"\"I don't know,\" Magnus said. \"Does he normally just lie on the floor like that without moving?” ― City of Ashes",
    "Cassandra Clare"
  ],
  [
    "A good friend will always stab you in the front.",
    "Oscar Wilde"
  ],
  [
    "For attractive lips, speak words of kindness.For lovely eyes, seek out the good in people.For a slim figure, share your food with the hungry.For beautiful hair, let a child run his fingers through it once a day.For poise, walk with the knowledge you’ll never walk alone....We leave you a tradition with a future.The tender loving care of human beings will never become obsolete.People even more than things have to be restored, renewed, revived, reclaimed and redeemed and redeemed and redeemed.Never throw out anybody.Remember, if you ever need a helping hand, you’ll find one at the end of your arm.As you grow older, you will discover that you have two hands: one for helping yourself, the other for helping others.Your “good old days” are still ahead of you, may you have many of them.” ― In One Era & Out the Other",
    "Sam Levenson"
  ],
  [
    "Mr. Moony presents his compliments to Professor Snape, and begs him to keep his abnormally large nose out of other people's business.Mr. Prongs agrees with Mr. Moony, and would like to add that Professor Snape is an ugly git.Mr. Padfoot would like to register his astonishment that an idiot like that ever became a professor.Mr. Wormtail bids Professor Snape good day, and advises him to wash his hair, the slimeball.” ― Harry Potter and the Prisoner of Azkaban",
    "J.K. Rowling"
  ],
  [
    "Grief does not change you, Hazel. It reveals you.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Don't think or judge, just listen.” ― Just Listen",
    "Sarah Dessen"
  ],
  [
    "You cannot find peace by avoiding life.” ― The Hours",
    "Michael Cunningham"
  ],
  [
    "When you're in jail, a good friend will be trying to bail you out. A best friend will be in the cell next to you saying, 'Damn, that was fun'.",
    "Groucho Marx"
  ],
  [
    "Some humans would do anything to see if it was possible to do it. If you put a large switch in some cave somewhere, with a sign on it saying 'End-of-the-World Switch. PLEASE DO NOT TOUCH', the paint wouldn't even have time to dry.” ― Thief of Time",
    "Terry Pratchett"
  ],
  [
    "For instance, on the planet Earth, man had always assumed that he was more intelligent than dolphins because he had achieved so much—the wheel, New York, wars and so on—whilst all the dolphins had ever done was muck about in the water having a good time. But conversely, the dolphins had always believed that they were far more intelligent than man—for precisely the same reasons.” ― The Hitchhiker's Guide to the Galaxy",
    "Douglas Adams"
  ],
  [
    "Be kind, for everyone you meet is fighting a harder battle.",
    "Plato"
  ],
  [
    "He can run faster than Severus Snape confronted with shampoo.” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "And now here is my secret, a very simple secret: It is only with the heart that one can see rightly; what is essential is invisible to the eye.” ― The Little Prince",
    "Antoine de Saint-Exupéry"
  ],
  [
    "Those who believe in telekinetics, raise my hand.",
    "Kurt Vonnegut"
  ],
  [
    "Whatever you are, be a good one.",
    "Abraham Lincoln"
  ],
  [
    "And now I’m looking at you,” he said, “and you’re asking me if I still want you, as if I could stop loving you. As if I would want to give up the thing that makes me stronger than anything else ever has. I never dared give much of myself to anyone before – bits of myself to the Lightwoods, to Isabelle and Alec, but it took years to do it – but, Clary, since the first time I saw you, I have belonged to you completely. I still do. If you want me.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "Doubt thou the stars are fire;Doubt that the sun doth move;Doubt truth to be a liar;But never doubt I love.” ― Hamlet",
    "William Shakespeare"
  ],
  [
    "We write to taste life twice, in the moment and in retrospect.",
    "Anais Nin"
  ],
  [
    "Attitude is a choice. Happiness is a choice. Optimism is a choice. Kindness is a choice. Giving is a choice. Respect is a choice. Whatever choice you make makes you. Choose wisely.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "If my life is going to mean anything, I have to live it myself.” ― The Lightning Thief",
    "Rick Riordan"
  ],
  [
    "I wanted a perfect ending. Now I've learned, the hard way, that some poems don't rhyme, and some stories don't have a clear beginning, middle, and end. Life is about not knowing, having to change, taking the moment and making the best of it, without knowing what's going to happen next.Delicious Ambiguity.",
    "Gilda Radner"
  ],
  [
    "Women are meant to be loved, not to be understood.” ― Lord Arthur Savile's Crime and Other Stories",
    "Oscar Wilde"
  ],
  [
    "Every heart sings a song, incomplete, until another heart whispers back. Those who wish to sing always find a song. At the touch of a lover, everyone becomes a poet.",
    "Plato"
  ],
  [
    "When you are courting a nice girl an hour seems like a second. When you sit on a red-hot cinder a second seems like an hour. That's relativity.",
    "Albert Einstein"
  ],
  [
    "There's a fine line between genius and insanity. I have erased this line.",
    "Oscar Levant"
  ],
  [
    "I took a deep breath and listened to the old brag of my heart. I am, I am, I am.” ― The Bell Jar",
    "Sylvia Plath"
  ],
  [
    "I have hated words and I have loved them, and I hope I have made them right.” ― The Book Thief",
    "Markus Zusak"
  ],
  [
    "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Let us find the dam snack bar,\" Zoe said. \"We should eat while we can.\"Grover cracked a smile. \"The dam snack bar?\"Zoe blinked. \"Yes. What is funny?\"\"Nothing,\" Grover said, trying to keep a straight face. \"I could use some dam french fries.\"Even Thalia smiled at that. \"And I need to use the dam restroom.\"...I started cracking up, and Thalia and Grover joined in, while Zoe just looked at me. \"I do not understand.\"\"I want to use the dam water fountain,\" Grover said.\"And...\" Thalia tried to catch her breath. \"I want to buy a dam t-shirt.” ― The Titan’s Curse",
    "Rick Riordan"
  ],
  [
    "Sleep is good, he said, and books are better.",
    "George R. R. Martin"
  ],
  [
    "The meeting of two personalities is like the contact of two chemical substances: if there is any reaction, both are transformed.",
    "Carl Gustav Jung"
  ],
  [
    "Where there is love there is life.",
    "Mahatma Gandhi"
  ],
  [
    "Two wrongs don't make a right, but they make a good excuse.",
    "Thomas Szasz"
  ],
  [
    "You can't force love, I realized. It's there or it isn't. If it's not there, you've got to be able to admit it. If it is there, you've got to do whatever it takes to protect the ones you love.” ― Frostbite",
    "Richelle Mead"
  ],
  [
    "Don't touch any of my weapons without my permission.\"\"Well, there goes my plan for selling them all on eBay,\" Clary muttered.\"Selling them on what?\"Clary smiled blandly at him. \"A mythical place of great magical power.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "Wicked people never have time for reading. It's one of the reasons for their wickedness.",
    "Lemony Snicket"
  ],
  [
    "I don't want to go to heaven. None of my friends are there.",
    "Oscar Wilde"
  ],
  [
    "Some women choose to follow men, and some women choose to follow their dreams. If you're wondering which way to go, remember that your career will never wake up and tell you that it doesn't love you anymore.",
    "Lady Gaga"
  ],
  [
    "Promise me you'll always remember: You're braver than you believe, and stronger than you seem, and smarter than you think.",
    "Carter Crocker"
  ],
  [
    "I think you still love me, but we can’t escape the fact that I’m not enough for you. I knew this was going to happen. So I’m not blaming you for falling in love with another woman. I’m not angry, either. I should be, but I’m not. I just feel pain. A lot of pain. I thought I could imagine how much this would hurt, but I was wrong.” ― South of the Border, West of the Sun",
    "Haruki Murakami"
  ],
  [
    "Your task is not to seek for love, but merely to seek and find all the barriers within yourself that you have built against it.",
    "Rumi"
  ],
  [
    "I love you. I am who I am because of you. You are every reason, every hope, and every dream I've ever had, and no matter what happens to us in the future, everyday we are together is the greatest day of my life. I will always be yours. ” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "Substitute 'damn' every time you're inclined to write 'very;' your editor will delete it and the writing will be just as it should be.",
    "Mark Twain"
  ],
  [
    "It's really a wonder that I haven't dropped all my ideals, because they seem so absurd and impossible to carry out. Yet I keep them, because in spite of everything, I still believe that people are really good at heart.” ― The Diary of a Young Girl",
    "Anne Frank"
  ],
  [
    "If you expect nothing from somebody you are never disappointed.” ― The Bell Jar",
    "Sylvia Plath"
  ],
  [
    "If ever there is tomorrow when we're not together... there is something you must always remember. You are braver than you believe, stronger than you seem, and smarter than you think. But the most important thing is, even if we're apart... I'll always be with you.",
    "Carter Crocker"
  ],
  [
    "I've never fooled anyone. I've let people fool themselves. They didn't bother to find out who and what I was. Instead they would invent a character for me. I wouldn't argue with them. They were obviously loving somebody I wasn't.",
    "Marilyn Monroe"
  ],
  [
    "Get busy living or get busy dying.” ― Different Seasons",
    "Stephen King"
  ],
  [
    "I love sleep. My life has the tendency to fall apart when I'm awake, you know?",
    "Ernest Hemingway"
  ],
  [
    "When it comes down to it, I let them think what they want. If they care enough to bother with what I do, then I'm already better than them.",
    "Marilyn Monroe"
  ],
  [
    "A clever person solves a problem. A wise person avoids it.",
    "Albert Einstein"
  ],
  [
    "The best love is the kind that awakens the soul and makes us reach for more, that plants a fire in our hearts and brings peace to our minds. And that's what you've given me. That's what I'd hoped to give you forever",
    "Nicholas Sparks"
  ],
  [
    "Out beyond ideas of wrongdoing and rightdoing there is a field.I'll meet you there.When the soul lies down in that grassthe world is too full to talk about.",
    "Rumi"
  ],
  [
    "Pain and suffering are always inevitable for a large intelligence and a deep heart. The really great men must, I think, have great sadness on earth.” ― Crime and Punishment",
    "Fyodor Dostoevsky"
  ],
  [
    "Destroying things is much easier than making them.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "Nobody has ever measured, not even poets, how much the heart can hold.",
    "Zelda Fitzgerald"
  ],
  [
    "I, with a deeper instinct, choose a man who compels my strength, who makes enormous demands on me, who does not doubt my courage or my toughness, who does not believe me naïve or innocent, who has the courage to treat me like a woman.",
    "Anaïs Nin"
  ],
  [
    "It's only after we've lost everything that we're free to do anything.” ― Fight Club",
    "Chuck Palahniuk"
  ],
  [
    "When someone shows you who they are believe them the first time.",
    "Maya Angelou"
  ],
  [
    "Tell me, what is it you plan to do with your one wild and precious life?",
    "Mary Oliver"
  ],
  [
    "You know the world is going crazy when the best rapper is a white guy, the best golfer is a black guy, the tallest guy in the NBA is Chinese, the Swiss hold the America's Cup, France is accusing the U.S. of arrogance, Germany doesn't want to go to war, and the three most powerful men in America are named \"Bush\", \"Dick\", and \"Colin.\" Need I say more?",
    "Chris Rock"
  ],
  [
    "First they ignore you. Then they ridicule you. And then they attack you and want to burn you. And then they build monuments to you.",
    "Nicholas Klein"
  ],
  [
    "There are two basic motivating forces: fear and love. When we are afraid, we pull back from life. When we are in love, we open to all that life has to offer with passion, excitement, and acceptance. We need to learn to love ourselves first, in all our glory and our imperfections. If we cannot love ourselves, we cannot fully open to our ability to love others or our potential to create. Evolution and all hopes for a better world rest in the fearlessness and open-hearted vision of people who embrace life.",
    "John Lennon"
  ],
  [
    "Death's got an Invisibility Cloak?\" Harry interrupted again.\"So he can sneak up on people,\" said Ron. \"Sometimes he gets bored of running at them, flapping his arms and shrieking...” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "You think your pain and your heartbreak are unprecedented in the history of the world, but then you read. It was books that taught me that the things that tormented me most were the very things that connected me with all the people who were alive, who had ever been alive.” ― Giovanni’s Room",
    "James Baldwin"
  ],
  [
    "You educate a man; you educate a man. You educate a woman; you educate a generation.",
    "Brigham Young"
  ],
  [
    "Well, don't expect us to be too impressed. We just saw Finnick Odair in his underwear.” ― Mockingjay",
    "Suzanne Collins"
  ],
  [
    "Once upon a time there was a boy who loved a girl, and her laughter was a question he wanted to spend his whole life answering.” ― The History of Love",
    "Nicole Krauss"
  ],
  [
    "If the world were merely seductive, that would be easy. If it were merely challenging, that would be no problem. But I arise in the morning torn between a desire to improve the world and a desire to enjoy the world. This makes it hard to plan the day.",
    "E.B. White"
  ],
  [
    "I believe that imagination is stronger than knowledge. That myth is more potent than history. That dreams are more powerful than facts. That hope always triumphs over experience. That laughter is the only cure for grief. And I believe that love is stronger than death.” ― All I Really Need to Know I Learned in Kindergarten: Uncommon Thoughts On Common Things",
    "Robert Fulghum"
  ],
  [
    "It means 'Shadowhunters: Looking Better in Black Than the Widows of our Enemies Since 1234'.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "Any fool can know. The point is to understand.",
    "Albert Einstein"
  ],
  [
    "We all die. The goal isn't to live forever, the goal is to create something that will.” ― Diary",
    "Chuck Palahniuk"
  ],
  [
    "We loved with a love that was more than love.",
    "Edgar Allen Poe"
  ],
  [
    "These woods are lovely, dark and deep,But I have promises to keep,And miles to go before I sleep,And miles to go before I sleep.” ― Stopping by Woods on a Snowy Evening",
    "Robert Frost"
  ],
  [
    "The fault, dear Brutus, is not in our stars, but in ourselves.” ― Julius Caesar",
    "William Shakespeare"
  ],
  [
    "Life can only be understood backwards; but it must be lived forwards.",
    "Søren Kierkegaard"
  ],
  [
    "Isn't it nice to think that tomorrow is a new day with no mistakes in it yet?",
    "L.M. Montgomery"
  ],
  [
    "Reader, suppose you were an idiot. And suppose you were a member of Congress. But I repeat myself.",
    "Mark Twain"
  ],
  [
    "We have to dare to be ourselves, however frightening or strange that self may prove to be.",
    "May Sarton"
  ],
  [
    "Books are the perfect entertainment: no commercials, no batteries, hours of enjoyment for each dollar spent. What I wonder is why everybody doesn't carry a book around for those inevitable dead spots in life.",
    "Stephen King"
  ],
  [
    "Anyone who lives within their means suffers from a lack of imagination.",
    "Oscar Wilde"
  ],
  [
    "I believe that mankind's destiny lies in the stars. I believe that candy really did taste better when I was a kid, that it's aerodynamically impossible for a bumble bee to fly, that light is a wave and a particle, that there's a cat in a box somewhere who's alive and dead at the same time (although if they don't ever open the box to feed it it'll eventually just be two different kinds of dead), and that there are stars in the universe billions of years older than the universe itself.",
    "Neil Gaiman"
  ],
  [
    "It is sometimes an appropriate response to reality to go insane.” ― Valis",
    "Philip K. Dick"
  ],
  [
    "And so the lion fell in love with the lamb…\" he murmured. I looked away, hiding my eyes as I thrilled to the word.\"What a stupid lamb,\" I sighed.\"What a sick, masochistic lion.” ― Twilight",
    "Stephenie Meyer"
  ],
  [
    "Science without religion is lame, religion without science is blind.",
    "Albert Einstein"
  ],
  [
    "I would have come for you. And if I couldn't walk, I'd crawl to you, and no matter how broken we were, we'd fight our way out together-knives drawn, pistols blazing. Because that's what we do. We never stop fighting.” ― Crooked Kingdom",
    "Leigh Bardugo"
  ],
  [
    "You can't stay in your corner of the Forest waiting for others to come to you. You have to go to them sometimes.” ― Winnie-the-Pooh",
    "A.A. Milne"
  ],
  [
    "Let us read, and let us dance; these two amusements will never do any harm to the world.",
    "Voltaire"
  ],
  [
    "Eleanor was right. She never looked nice. She looked like art, and art wasn't supposed to look nice; it was supposed to make you feel something.” ― Eleanor & Park",
    "Rainbow Rowell"
  ],
  [
    "All the world is made of faith, and trust, and pixie dust.” ― Peter Pan",
    "J.M. Barrie"
  ],
  [
    "I do not want people to be very agreeable, as it saves me the trouble of liking them a great deal.” ― Jane Austen's Letters",
    "Jane Austen"
  ],
  [
    "To love. To be loved. To never forget your own insignificance. To never get used to the unspeakable violence and the vulgar disparity of life around you. To seek joy in the saddest places. To pursue beauty to its lair. To never simplify what is complicated or complicate what is simple. To respect strength, never power. Above all, to watch. To try and understand. To never look away. And never, never to forget.” ― The Cost of Living",
    "Arundhati Roy"
  ],
  [
    "When I look at my room, I see a girl who loves books.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "Every saint has a past, and every sinner has a future.",
    "Oscar Wilde"
  ],
  [
    "We fell in love, despite our differences, and once we did, something rare and beautiful was created. For me, love like that has only happened once, and that's why every minute we spent together has been seared in my memory. I'll never forget a single moment of it.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "Life is a book and there are a thousand pages I have not yet read.” ― Clockwork Princess",
    "Cassandra Clare"
  ],
  [
    "The more I know of the world, the more I am convinced that I shall never see a man whom I can really love. I require so much!” ― Sense and Sensibility",
    "Jane Austen"
  ],
  [
    "Unless someone like you cares a whole awful lot,Nothing is going to get better. It's not.” ― The Lorax",
    "Dr. Seuss"
  ],
  [
    "The secret of life, though, is to fall seven times and to get up eight times.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "Going to church doesn’t make you a Christian any more than going to a garage makes you an automobile.” ― \"Billy\" Sunday, the man and his message: with his own words which have won thousands for Christ",
    "Billy Sunday"
  ],
  [
    "For those who believe in God, most of the big questions are answered. But for those of us who can't readily accept the God formula, the big answers don't remain stone-written. We adjust to new conditions and discoveries. We are pliable. Love need not be a command nor faith a dictum. I am my own god. We are here to unlearn the teachings of the church, state, and our educational system. We are here to drink beer. We are here to kill war. We are here to laugh at the odds and live our lives so well that Death will tremble to take us.",
    "Charles Bukowski"
  ],
  [
    "This is a good sign, having a broken heart. It means we have tried for something.” ― Eat, Pray, Love",
    "Elizabeth Gilbert"
  ],
  [
    "Hope is the thing with feathers That perches in the soul And sings the tune without the words And never stops at all.",
    "Emily Dickinson"
  ],
  [
    "The planet is fine. The people are fucked.",
    "George Carlin"
  ],
  [
    "Chance is perhaps the pseudonym of God when he does not want to sign.",
    "Théophile Gautier"
  ],
  [
    "I DON'T CARE!\" Harry yelled at them, snatching up a lunascope and throwing it into the fireplace. \"I'VE HAD ENOUGH, I'VE SEEN ENOUGH, I WANT OUT, I WANT IT TO END, I DON'T CARE ANYMORE!\"\"You do care,\" said Dumbledore. He had not flinched or made a single move to stop Harry demolishing his office. His expression was calm, almost detached. \"You care so much you feel as though you will bleed to death with the pain of it.” ― Harry Potter and the Order of the Phoenix",
    "J.K. Rowling"
  ],
  [
    "Deep in the meadow, hidden far awayA cloak of leaves, a moonbeam rayForget your woes and let your troubles layAnd when it's morning again, they'll wash awayHere it's safe, here it's warmHere the daisies guard you from every harmHere your dreams are sweet and tomorrow brings them trueHere is the place where I love you.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "Instead of worrying about what you cannot control, shift your energy to what you can create.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Experience is merely the name men gave to their mistakes.” ― The Picture of Dorian Gray",
    "Oscar Wilde"
  ],
  [
    "You could rattle the stars,\" she whispered. \"You could do anything, if only you dared. And deep down, you know it, too. That’s what scares you most.” ― Throne of Glass",
    "Sarah J. Maas"
  ],
  [
    "Hell is empty and all the devils are here.” ― The Tempest",
    "William Shakespeare"
  ],
  [
    "Never laugh at live dragons.",
    "J.R.R. Tolkien"
  ],
  [
    "You're a prefect? Oh Ronnie! That's everyone in the family!\"\"What are Fred and I? Next door neighbors?” ― Harry Potter and the Order of the Phoenix",
    "J.K. Rowling"
  ],
  [
    "We should all start to live before we get too old. Fear is stupid. So are regrets.",
    "Marilyn Monroe"
  ],
  [
    "And I'm suppose to sit by while you date boys and fall in love with someone else, get married...?\" His voice tightened. \"And meanwhile, I'll die a little bit more every day, watching.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "Faithless is he that says farewell when the road darkens.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "Some people care too much. I think it's called love.” ― Winnie-the-Pooh",
    "A.A. Milne"
  ],
  [
    "When I have a little money, I buy books; and if I have any left, I buy food and clothes.",
    "Desiderius Erasmus Roterodamus"
  ],
  [
    "There will come a time when all of us are dead. All of us. There will come a time when there are no human beings remaining to remember that anyone ever existed or that our species ever did anything. There will be no one left to remember Aristotle or Cleopatra, let alone you. Everything that we did and built and wrote and thought and discovered will be forgotten and all of this will have been for naught. Maybe that time is coming soon and maybe it is millions of years away, but even if we survive the collapse of our sun, we will not survive forever. There was time before organisms experienced consciousness, and there will be time after. And if the inevitability of human oblivion worries you, I encourage you to ignore it. God knows that’s what everyone else does.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Sometimes you climb out of bed in the morning and you think, I'm not going to make it, but you laugh inside — remembering all the times you've felt that way.",
    "Charles Bukowski"
  ],
  [
    "Some books should be tasted, some devoured, but only a few should be chewed and digested thoroughly.",
    "Sir Francis Bacon"
  ],
  [
    "One, remember to look up at the stars and not down at your feet. Two, never give up work. Work gives you meaning and purpose and life is empty without it. Three, if you are lucky enough to find love, remember it is there and don't throw it away.",
    "Stephen Hawking"
  ],
  [
    "Those who dream by day are cognizant of many things which escape those who dream only by night.” ― Eleonora",
    "Edgar Allan Poe"
  ],
  [
    "It is not the critic who counts; not the man who points out how the strong man stumbles, or where the doer of deeds could have done them better. The credit belongs to the man who is actually in the arena, whose face is marred by dust and sweat and blood; who strives valiantly; who errs, who comes short again and again, because there is no effort without error and shortcoming; but who does actually strive to do the deeds; who knows great enthusiasms, the great devotions; who spends himself in a worthy cause; who at the best knows in the end the triumph of high achievement, and who at the worst, if he fails, at least fails while daring greatly, so that his place shall never be with those cold and timid souls who neither know victory nor defeat.",
    "Theodore Roosevelt"
  ],
  [
    "Eating and reading are two pleasures that combine admirably.",
    "C.S. Lewis"
  ],
  [
    "I believe in everything until it's disproved. So I believe in fairies, the myths, dragons. It all exists, even if it's in your mind. Who's to say that dreams and nightmares aren't as real as the here and now?",
    "John Lennon"
  ],
  [
    "You can talk with someone for years, everyday, and still, it won't mean as much as what you can have when you sit in front of someone, not saying a word, yet you feel that person with your heart, you feel like you have known the person for forever.... connections are made with the heart, not the tongue.",
    "C. JoyBell C."
  ],
  [
    "In a time of deceit telling the truth is a revolutionary act.",
    "George Orwell"
  ],
  [
    "I heard what you said. I’m not the silly romantic you think. I don’t want the heavens or the shooting stars. I don’t want gemstones or gold. I have those things already. I want…a steady hand. A kind soul. I want to fall asleep, and wake, knowing my heart is safe. I want to love, and be loved.",
    "Shana Abe"
  ],
  [
    "Here’s to books, the cheapest vacation you can buy.",
    "Charlaine Harris"
  ],
  [
    "Pain is inevitable. Suffering is optional.” ― What I Talk About When I Talk About Running",
    "haruki murakami"
  ],
  [
    "The mind is its own place, and in itself can make a heaven of hell, a hell of heaven..” ― Paradise Lost",
    "John Milton"
  ],
  [
    "I wanted so badly to lie down next to her on the couch, to wrap my arms around her and sleep. Not fuck, like in those movies. Not even have sex. Just sleep together in the most innocent sense of the phrase. But I lacked the courage and she had a boyfriend and I was gawky and she was gorgeous and I was hopelessly boring and she was endlessly fascinating. So I walked back to my room and collapsed on the bottom bunk, thinking that if people were rain, I was drizzle and she was hurricane.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "The world is a book and those who do not travel read only one page.",
    "St. Augustine"
  ],
  [
    "If you're reading this...Congratulations, you're alive.If that's not something to smile about,then I don't know what is.” ― Monsters Under Your Head",
    "Chad Sugg"
  ],
  [
    "A guy and a girl can be just friends, but at one point or another, they will fall for each other...Maybe temporarily, maybe at the wrong time, maybe too late, or maybe forever",
    "Dave Matthews Band"
  ],
  [
    "I am not young enough to know everything.",
    "Oscar Wilde"
  ],
  [
    "Reading is one form of escape. Running for your life is another.",
    "Lemony Snicket"
  ],
  [
    "One day I will find the right words, and they will be simple.” ― The Dharma Bums",
    "Jack Kerouac"
  ],
  [
    "It is the unknown we fear when we look upon death and darkness, nothing more.” ― Harry Potter and the Half-Blood Prince",
    "J.K. Rowling"
  ],
  [
    "There is nothing either good or bad, but thinking makes it so.” ― Hamlet",
    "William Shakespear"
  ],
  [
    "If we knew what it was we were doing, it would not be called research, would it?",
    "Albert Einstein"
  ],
  [
    "Reality is merely an illusion, albeit a very persistent one.",
    "Albert Einstein"
  ],
  [
    "If a cluttered desk is a sign of a cluttered mind, of what, then, is an empty desk a sign?",
    "Laurence J. Peter"
  ],
  [
    "Monsters are real, and ghosts are real too. They live inside us, and sometimes, they win.",
    "Stephen King"
  ],
  [
    "The world is indeed full of peril, and in it there are many dark places; but still there is much that is fair, and though in all lands love is now mingled with grief, it grows perhaps the greater.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "I learned this, at least, by my experiment: that if one advances confidently in the direction of his dreams, and endeavors to live the life which he has imagined, he will meet with a success unexpected in common hours.” ― Walden: Or, Life in the Woods",
    "Henry David Thoreau"
  ],
  [
    "I wanted you to see what real courage is, instead of getting the idea that courage is a man with a gun in his hand. It's when you know you're licked before you begin, but you begin anyway and see it through no matter what.” ― To Kill a Mockingbird",
    "Harper Lee"
  ],
  [
    "How lucky I am to have known somebody and something that saying goodbye to is so damned awful.” ― The Other Side of the Mountain: The Story of Jill Kinmont",
    "Evans G. Valens"
  ],
  [
    "You get a little moody sometimes but I think that's because you like to read. People that like to read are always a little fucked up.” ― The Prince of Tides",
    "Pat Conroy"
  ],
  [
    "I have no special talents. I am only passionately curious.",
    "Albert Einstein"
  ],
  [
    "Don’t go around saying the world owes you a living. The world owes you nothing. It was here first.",
    "Mark Twain"
  ],
  [
    "We live and breathe words. .... It was books that made me feel that perhaps I was not completely alone. They could be honest with me, and I with them. Reading your words, what you wrote, how you were lonely sometimes and afraid, but always brave; the way you saw the world, its colors and textures and sounds, I felt--I felt the way you thought, hoped, felt, dreamt. I felt I was dreaming and thinking and feeling with you. I dreamed what you dreamed, wanted what you wanted--and then I realized that truly I just wanted you.” ― Clockwork Prince",
    "Cassandra Clare"
  ],
  [
    "I've never been lonely. I've been in a room -- I've felt suicidal. I've been depressed. I've felt awful -- awful beyond all -- but I never felt that one other person could enter that room and cure what was bothering me...or that any number of people could enter that room. In other words, loneliness is something I've never been bothered with because I've always had this terrible itch for solitude. It's being at a party, or at a stadium full of people cheering for something, that I might feel loneliness. I'll quote Ibsen, \"The strongest men are the most alone.\" I've never thought, \"Well, some beautiful blonde will come in here and give me a fuck-job, rub my balls, and I'll feel good.\" No, that won't help. You know the typical crowd, \"Wow, it's Friday night, what are you going to do? Just sit there?\" Well, yeah. Because there's nothing out there. It's stupidity. Stupid people mingling with stupid people. Let them stupidify themselves. I've never been bothered with the need to rush out into the night. I hid in bars, because I didn't want to hide in factories. That's all. Sorry for all the millions, but I've never been lonely. I like myself. I'm the best form of entertainment I have. Let's drink more wine!",
    "Charles Bukowski"
  ],
  [
    "I might be in love with you.\" He smiles a little. \"I'm waiting until I'm sure to tell you, though.” ― Divergent",
    "Veronica Roth"
  ],
  [
    "I spent my life folded between the pages of books.In the absence of human relationships I formed bonds with paper characters. I lived love and loss through stories threaded in history; I experienced adolescence by association. My world is one interwoven web of words, stringing limb to limb, bone to sinew, thoughts and images all together. I am a being comprised of letters, a character created by sentences, a figment of imagination formed through fiction.” ― Shatter Me",
    "Tahereh Mafi"
  ],
  [
    "It is a curious thing, the death of a loved one. We all know that our time in this world is limited, and that eventually all of us will end up underneath some sheet, never to wake up. And yet it is always a surprise when it happens to someone we know. It is like walking up the stairs to your bedroom in the dark, and thinking there is one more stair than there is. Your foot falls down, through the air, and there is a sickly moment of dark surprise as you try and readjust the way you thought of things.” ― Horseradish: Bitter Truths You Can't Avoid",
    "Lemony Snicket"
  ],
  [
    "Never go to bed mad. Stay up and fight.",
    "Phyllis Diller"
  ],
  [
    "A life spent making mistakes is not only more honorable, but more useful than a life spent doing nothing.",
    "George Bernard Shaw"
  ],
  [
    "There are no good girls gone wrong - just bad girls found out.",
    "Mae West"
  ],
  [
    "There is neither happiness nor misery in the world; there is only the comparison of one state with another, nothing more. He who has felt the deepest grief is best able to experience supreme happiness. We must have felt what it is to die, Morrel, that we may appreciate the enjoyments of life. \" Live, then, and be happy, beloved children of my heart, and never forget, that until the day God will deign to reveal the future to man, all human wisdom is contained in these two words, 'Wait and Hope.",
    "Alexandre Dumas"
  ],
  [
    "A thing is not necessarily true because a man dies for it.",
    "Oscar Wilde"
  ],
  [
    "We delight in the beauty of the butterfly, but rarely admit the changes it has gone through to achieve that beauty.",
    "Maya Angelou"
  ],
  [
    "Talent hits a target no one else can hit. Genius hits a target no one else can see.",
    "Arthur Schopenhauer"
  ],
  [
    "Do you remember back at the hotel when you promised that if we lived, you’d get dressed up in a nurse’s outfit and give me a sponge bath?\" asked Jace.\"It was Simon who promised you the sponge bath.\"\"As soon as I’m back on my feet, handsome,\" said Simon.\"I knew we should have left you a rat.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "Always do what you are afraid to do.",
    "Ralph Waldo Emerson"
  ],
  [
    "They say a person needs just three things to be truly happy in this world: someone to love, something to do, and something to hope for.",
    "Tom Bodett"
  ],
  [
    "I like work: it fascinates me. I can sit and look at it for hours.",
    "Jerome K. Jerome"
  ],
  [
    "It is hard enough to remember my opinions, without also remembering my reasons for them!",
    "Friedrich Nietzsche"
  ],
  [
    "When I was 5 years old, my mother always told me that happiness was the key to life. When I went to school, they asked me what I wanted to be when I grew up. I wrote down ‘happy’. They told me I didn’t understand the assignment, and I told them they didn’t understand life.",
    "John Lennon"
  ],
  [
    "All happy families are alike; each unhappy family is unhappy in its own way.” ― Anna Karenina",
    "Leo Tolstoy"
  ],
  [
    "Somewhere, something incredible is waiting to be known.",
    "Carl Sagan"
  ],
  [
    "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.” ― Pride and Prejudice",
    "Jane Austen"
  ],
  [
    "I have decided to stick to love...Hate is too great a burden to bear.” ― A Testament of Hope: The Essential Writings and Speeches",
    "Martin Luther King Jr."
  ],
  [
    "I think that if I ever have kids, and they are upset, I won't tell them that people are starving in China or anything like that because it wouldn't change the fact that they were upset. And even if somebody else has it much worse, that doesn't really change the fact that you have what you have.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "Our lives begin to end the day we become silent about things that matter.” ― I Have a Dream: Writings and Speeches That Changed the World",
    "Martin Luther King Jr."
  ],
  [
    "Be the reason someone smiles. Be the reason someone feels loved and believes in the goodness in people.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "I hope that in this year to come, you make mistakes. Because if you are making mistakes...you're Doing Something.",
    "Neil Gaiman"
  ],
  [
    "What's meant to be will always find a way",
    "Trisha Yearwood"
  ],
  [
    "There are two motives for reading a book; one, that you enjoy it; the other, that you can boast about it.",
    "Bertrand Russell"
  ],
  [
    "Whoever fights monsters should see to it that in the process he does not become a monster. And if you gaze long enough into an abyss, the abyss will gaze back into you.",
    "Friedrich Nietzsche"
  ],
  [
    "And by the way, everything in life is writable about if you have the outgoing guts to do it, and the imagination to improvise. The worst enemy to creativity is self-doubt.” ― The Unabridged Journals of Sylvia Plath",
    "Sylvia Plath"
  ],
  [
    "There are few people whom I really love, and still fewer of whom I think well. The more I see of the world, the more am I dissatisfied with it; and every day confirms my belief of the inconsistency of all human characters, and of the little dependence that can be placed on the appearance of merit or sense.” ― Pride and Prejudice",
    "Jane Austen"
  ],
  [
    "Do not let your fire go out, spark by irreplaceable spark in the hopeless swamps of the not-quite, the not-yet, and the not-at-all. Do not let the hero in your soul perish in lonely frustration for the life you deserved and have never been able to reach. The world you desire can be won. It exists.. it is real.. it is possible.. it's yours.” ― Atlas Shrugged",
    "Ayn Rand"
  ],
  [
    "When his life was ruined, his family killed, his farm destroyed, Job knelt down on the ground and yelled up to the heavens, \"Why god? Why me?\" and the thundering voice of God answered, There's just something about you that pisses me off.” ― Storm of the Century",
    "Stephen King"
  ],
  [
    "Make it a rule never to give a child a book you would not read yourself.",
    "George Bernard Shaw"
  ],
  [
    "May I see you again?\" he asked. There was an endearing nervousness in his voice. I smiled. \"Sure.\"\"Tomorrow?\" he asked.\"Patience, grasshopper,\" I counseled. \"You don't want to seem overeager. \"Right, that's why I said tomorrow,\" he said. \"I want to see you again tonight. But I'm willing to wait all night and much of tomorrow.\" I rolled my eyes. \"I'm serious,\" he said. \"You don't even know me,\" I said. I grabbed the book from the center console. \"How about I call you when I finish this?\"\"But you don't even have my phone number,\" he said.\"I strongly suspect you wrote it in this book.\" He broke out into that goofy smile. \"And you say we don't know each other.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "For you, a thousand times over” ― The Kite Runner",
    "Khaled Hosseini"
  ],
  [
    "All animals are equal, but some animals are more equal than others.” ― Animal Farm",
    "George Orwell"
  ],
  [
    "I'm coming back into focus when Caesar asks him if he has a girlfriend back home. Peeta hesitates, then gives an unconvincing shake of his head.Handsome lad like you. There must be some special girl. Come on, what’s her name?\" says Caesar.Peeta sighs. \"Well, there is this one girl. I’ve had a crush on her ever since I can remember. But I’m pretty sure she didn’t know I was alive until the reaping.\"Sounds of sympathy from the crowd. Unrequited love they can relate to.She have another fellow?\" asks Caesar.I don’t know, but a lot of boys like her,\" says Peeta.So, here’s what you do. You win, you go home. She can’t turn you down then, eh?\" says Caesar encouragingly.I don’t think it’s going to work out. Winning...won’t help in my case,\" says Peeta.Why ever not?\" says Caesar, mystified.Peeta blushes beet red and stammers out. \"Because...because...she came here with me.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "The wound is the place where the Light enters you.",
    "Rumi"
  ],
  [
    "In the end, we will remember not the words of our enemies, but the silence of our friends.",
    "Martin Luther King Jr."
  ],
  [
    "And the day came when the risk to remain tight in a bud was more painful than the risk it took to blossom.",
    "Elizabeth Appell"
  ],
  [
    "That's always seemed so ridiculous to me, that people want to be around someone because they're pretty. It's like picking your breakfeast cereals based on color instead of taste.” ― Paper Towns",
    "John Green"
  ],
  [
    "If all else perished, and he remained, I should still continue to be; and if all else remained, and he were annihilated, the universe would turn to a mighty stranger.” ― Wuthering Heights",
    "Emily Jane Brontë"
  ],
  [
    "I have loved the stars too fondly to be fearful of the night.",
    "Sarah Williams"
  ],
  [
    "There is a theory which states that if ever anyone discovers exactly what the Universe is for and why it is here, it will instantly disappear and be replaced by something even more bizarre and inexplicable. There is another theory which states that this has already happened.” ― The Restaurant at the End of the Universe",
    "Douglas Adams"
  ],
  [
    "Hearts are made to be broken.” ― De Profundis",
    "Oscar Wilde"
  ],
  [
    "Sarcasm is the last refuge of the imaginatively bankrupt.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "The flower that blooms in adversity is the rarest and most beautiful of all.” ― Mulan",
    "Walt Disney Company"
  ],
  [
    "The loneliest moment in someone’s life is when they are watching their whole world fall apart, and all they can do is stare blankly.",
    "F. Scott Fitzgerald"
  ],
  [
    "If you're going to try, go all the way. Otherwise, don't even start. This could mean losing girlfriends, wives, relatives and maybe even your mind. It could mean not eating for three or four days. It could mean freezing on a park bench. It could mean jail. It could mean derision. It could mean mockery--isolation. Isolation is the gift. All the others are a test of your endurance, of how much you really want to do it. And, you'll do it, despite rejection and the worst odds. And it will be better than anything else you can imagine. If you're going to try, go all the way. There is no other feeling like that. You will be alone with the gods, and the nights will flame with fire. You will ride life straight to perfect laughter. It's the only good fight there is.” ― What Matters Most is How Well You Walk Through the Fire",
    "Charles Bukowski"
  ],
  [
    "You don't love someone for their looks, or their clothes, or for their fancy car, but because they sing a song only you can hear.",
    "oscar wilde"
  ],
  [
    "Never let your sense of morals prevent you from doing what is right.” ― Foundation",
    "Isaac Asimov"
  ],
  [
    "Of all sad words of tongue or pen, the saddest are these, 'It might have been.",
    "John Greenleaf Whittier"
  ],
  [
    "Think before you speak. Read before you think.” ― The Fran Lebowitz Reader",
    "Fran Lebowitz"
  ],
  [
    "You have enemies? Good. That means you've stood up for something, sometime in your life.",
    "Winston Churchill"
  ],
  [
    "Malachi scowled. \"I don't remember the Clave inviting you into the Glass City, Magnus Bane.\"\"They didn't,\" Magnus said. \"Your wards are down.\"\"Really?\" the Consul's voice dripped sarcasm. \"I hadn't noticed.\"Magnus looked concerned. \"That's terrible. Someone should have told you.\" He glanced at Luke. \"Tell him the wards are down.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "It is so hard to leave—until you leave. And then it is the easiest goddamned thing in the world.” ― Paper Towns",
    "John Green"
  ],
  [
    "Fantasy is hardly an escape from reality. It's a way of understanding it.",
    "Lloyd Alexander"
  ],
  [
    "You know, you could live a thousand lifetimes and not deserve him.” ― Catching Fire",
    "Suzanne Collins"
  ],
  [
    "Whether you think you can, or you think you can't--you're right.",
    "Henry Ford"
  ],
  [
    "Books are mirrors: you only see in them what you already have inside you.” ― The Shadow of the Wind",
    "Carlos Ruiz Zafón"
  ],
  [
    "Why did you do all this for me?' he asked. 'I don't deserve it. I've never done anything for you.' 'You have been my friend,' replied Charlotte. 'That in itself is a tremendous thing.” ― Charlotte’s Web",
    "E.B. White"
  ],
  [
    "Once you learn to read, you will be forever free.",
    "Frederick Douglass"
  ],
  [
    "THE FIRST TEN LIES THEY TELL YOU IN HIGH SCHOOL 1. We are here to help you. 2. You will have time to get to your class before the bell rings. 3. The dress code will be enforced. 4. No smoking is allowed on school grounds. 5. Our football team will win the championship this year. 6. We expect more of you here. 7. Guidance counselors are always available to listen. 8. Your schedule was created with you in mind. 9. Your locker combination is private. 10. These will be the years you look back on fondly. TEN MORE LIES THEY TELL YOU IN HIGH SCHOOL 1. You will use algebra in your adult lives. 2. Driving to school is a privilege that can be taken away. 3. Students must stay on campus during lunch. 4. The new text books will arrive any day now. 5. Colleges care more about you than your SAT scores. 6. We are enforcing the dress code. 7. We will figure out how to turn off the heat soon. 8. Our bus drivers are highly trained professionals. 9. There is nothing wrong with summer school. 10. We want to hear what you have to say.” ― Speak",
    "Laurie Halse Anderson"
  ],
  [
    "The boy never cried again, and he never forgot what he'd learned: that to love is to destroy, and that to be loved is to be the one destroyed.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "Think of all the beauty still left around you and be happy.",
    "Anne Frank"
  ],
  [
    "Here's all you have to know about men and women: women are crazy, men are stupid. And the main reason women are crazy is that men are stupid.” ― When Will Jesus Bring The Pork Chops?",
    "George Carlin"
  ],
  [
    "Courage is the most important of all the virtues because without courage, you can't practice any other virtue consistently.",
    "Maya Angelou"
  ],
  [
    "Two people in love, alone, isolated from the world, that's beautiful.",
    "Milan Kundera"
  ],
  [
    "I did not attend his funeral, but I sent a nice letter saying I approved of it.",
    "Mark Twain"
  ],
  [
    "This above all: to thine own self be true, And it must follow, as the night the day, Thou canst not then be false to any man.” ― Hamlet",
    "William Shakespeare"
  ],
  [
    "We're all going to die, all of us, what a circus! That alone should make us love each other but it doesn't. We are terrorized and flattened by trivialities, we are eaten up by nothing.",
    "Charles Bukowski"
  ],
  [
    "Faith is taking the first step even when you can't see the whole staircase.",
    "Martin Luther King Jr."
  ],
  [
    "Give a girl the right shoes, and she can conquer the world.",
    "Bette Midler"
  ],
  [
    "The best index to a person's character is how he treats people who can't do him any good, and how he treats people who can't fight back.",
    "Abigail Van Buren"
  ],
  [
    "I want to stand as close to the edge as I can without going over. Out on the edge you see all kinds of things you can't see from the center.” ― Player Piano",
    "Kurt Vonnegut"
  ],
  [
    "God created war so that Americans would learn geography.",
    "Mark Twain"
  ],
  [
    "Augustus Waters was a self-aggrandizing bastard. But we forgive him. We forgive him not because he had a heart as figuratively good as his literal one sucked, or because he knew more about how to hold a cigarette than any nonsmoker in history, or because he got eighteen years when he should've gotten more.''Seventeen,' Gus corrected.'I'm assuming you've got some time, you interupting bastard.'I'm telling you,' Isaac continued, 'Augustus Waters talked so much that he'd interupt you at his own funeral. And he was pretentious: Sweet Jesus Christ, that kid never took a piss without pondering the abundant metaphorical resonances of human waste production. And he was vain: I do not believe I have ever met a more physically attractive person who was more acutely aware of his own physical attractiveness.'But I will say this: When the scientists of the future show up at my house with robot eyes and they tell me to try them on, I will tell the scientists to screw off, because I do not want to see a world without him.'I was kind of crying by then.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "A human being is a part of the whole called by us universe, a part limited in time and space. He experiences himself, his thoughts and feeling as something separated from the rest, a kind of optical delusion of his consciousness. This delusion is a kind of prison for us, restricting us to our personal desires and to affection for a few persons nearest to us. Our task must be to free ourselves from this prison by widening our circle of compassion to embrace all living creatures and the whole of nature in its beauty.",
    "Albert Einstein"
  ],
  [
    "If you remember me, then I don't care if everyone else forgets.” ― Kafka on the Shore",
    "Haruki Murakami"
  ],
  [
    "Those who find ugly meanings in beautiful things are corrupt without being charming. This is a fault. Those who find beautiful meanings in beautiful things are the cultivated. For these there is hope. They are the elect to whom beautiful things mean only Beauty. There is no such thing as a moral or an immoral book. Books are well written, or badly written. That is all.” ― The Picture of Dorian Gray",
    "Oscar Wilde"
  ],
  [
    "What is a friend? A single soul dwelling in two bodies.",
    "Aristotle"
  ],
  [
    "She was a girl who knew how to be happy even when she was sad. And that’s important—you know",
    "Marilyn Monroe"
  ],
  [
    "I have a history of making decisions very quickly about men. I have always fallen in love fast and without measuring risks. I have a tendency not only to see the best in everyone, but to assume that everyone is emotionally capable of reaching his highest potential. I have fallen in love more times than I care to count with the highest potential of a man, rather than with the man himself, and I have hung on to the relationship for a long time (sometimes far too long) waiting for the man to ascend to his own greatness. Many times in romance I have been a victim of my own optimism.” ― Eat, Pray, Love",
    "Elizabeth Gilbert"
  ],
  [
    "The very essence of romance is uncertainty.” ― The Importance of Being Earnest and Other Plays",
    "Oscar Wilde"
  ],
  [
    "Accept yourself, love yourself, and keep moving forward. If you want to fly, you have to give up what weighs you down.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Books so special and rare and yours that advertising your affection feels like a betrayal.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Nobody realizes that some people expend tremendous energy merely to be normal.",
    "Albert Camus"
  ],
  [
    "Where is human nature so weak as in the bookstore?",
    "Henry Ward Beecherr"
  ],
  [
    "Take responsibility of your own happiness, never put it in other people’s hands.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "If at first you don't succeed, try, try again. Then quit. No use being a damn fool about it.",
    "W.C. Fields"
  ],
  [
    "Many boys will bring you flowers. But someday you'll meet a boy who will learn your favorite flower, your favorite song, your favorite sweet. And even if he is too poor to give you any of them, it won't matter because he will have taken the time to know you as no one else does. Only that boy earns your heart.” ― Six of Crows",
    "Leigh Bardugo"
  ],
  [
    "Waiting is painful. Forgetting is painful. But not knowing which to do is the worst kind of suffering.” ― By the River Piedra I Sat Down and Wept",
    "Paulo Coelho"
  ],
  [
    "I cannot live without books.",
    "Thomas Jefferson"
  ],
  [
    "I can't imagine a man really enjoying a book and reading it only once.",
    "C.S. Lewis"
  ],
  [
    "The unexamined life is not worth living.",
    "Socrates"
  ],
  [
    "There is always some madness in love. But there is also always some reason in madness.",
    "Friedrich Nietzsche"
  ],
  [
    "Bran thought about it. 'Can a man still be brave if he's afraid?''That is the only time a man can be brave,' his father told him.” ― A Game of Thrones",
    "George R.R. Martin"
  ],
  [
    "War is peace. Freedom is slavery. Ignorance is strength.” ― 1984",
    "George Orwell"
  ],
  [
    "Be mindful. Be grateful. Be positive. Be true. Be kind.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "For the two of us, home isn't a place. It is a person. And we are finally home.” ― Anna and the French Kiss",
    "Stephanie Perkins"
  ],
  [
    "The most important thing is to enjoy your life—to be happy—it's all that matters.",
    "Audrey Hepburn"
  ],
  [
    "Well, I’m not kissing the mundane,\" said Jace. \"I’d rather stay down here and rot.\"\"Forever?\" said Simon. \"Forever’s an awfully long time.\"Jace raised his eyebrows. \"I knew it,\" he said. \"You want to kiss me, don’t you?” ― City of Ashes",
    "Cassandra Clare"
  ],
  [
    "I cannot fix on the hour, or the spot, or the look or the words, which laid the foundation. It is too long ago. I was in the middle before I knew that I had begun.” ― Pride and Prejudice",
    "Jane Austen"
  ],
  [
    "The most courageous act is still to think for yourself. Aloud.",
    "Coco Chanel"
  ],
  [
    "People aren't either wicked or noble. They're like chef's salads, with good things and bad things chopped and mixed together in a vinaigrette of confusion and conflict.” ― The Grim Grotto",
    "Lemony Snicket"
  ],
  [
    "Should I kill myself, or have a cup of coffee?",
    "Albert Camus"
  ],
  [
    "Read, read, read. Read everything -- trash, classics, good and bad, and see how they do it. Just like a carpenter who works as an apprentice and studies the master. Read! You'll absorb it.Then write. If it's good, you'll find out. If it's not, throw it out of the window.",
    "William Faulkner"
  ],
  [
    "what matters most is how well you walk through the fire",
    "Charles Bukowski"
  ],
  [
    "Never be bullied into silence. Never allow yourself to be made a victim. Accept no one’s definition of your life; define yourself.",
    "Robert Frost"
  ],
  [
    "Everything in the world is about sex except sex. Sex is about power.",
    "Oscar Wilde"
  ],
  [
    "Love is so short, forgetting is so long.” ― Love: Ten Poems",
    "Pablo Neruda"
  ],
  [
    "Respect other people's feelings. It might mean nothing to you, but it could mean everything to them.",
    "Roy T. Bennett"
  ],
  [
    "I can be changed by what happens to me. But I refuse to be reduced by it.(Popular misquote of \"You may not control all the events that happen to you, but you can decide not to be reduced by them.\")” ― Letter to My Daughter",
    "Maya Angelou"
  ],
  [
    "Love is always patient and kind. It is never jealous. Love is never boastful or conceited. It is never rude or selfish. It does not take offense and is not resentful. Love takes no pleasure in other people’s sins, but delights in the truth. It is always ready to excuse, to trust, to hope, and to endure whatever comes.” ― Holy Bible: New International Version",
    "Anonymous"
  ],
  [
    "Man is least himself when he talks in his own person. Give him a mask, and he will tell you the truth.",
    "Oscar Wilde"
  ],
  [
    "No relationship is perfect, ever. There are always some ways you have to bend, to compromise, to give something up in order to gain something greater...The love we have for each other is bigger than these small differences. And that's the key. It's like a big pie chart, and the love in a relationship has to be the biggest piece. Love can make up for a lot.” ― This Lullaby",
    "Sarah Dessen"
  ],
  [
    "If you can't fly then run, if you can't run then walk, if you can't walk then crawl, but whatever you do you have to keep moving forward.",
    "Martin Luther King Jr."
  ],
  [
    "Try not to become a man of success. Rather become a man of value.",
    "Albert Einstein"
  ],
  [
    "I didn't want to wake up. I was having a much better time asleep. And that's really sad. It was almost like a reverse nightmare, like when you wake up from a nightmare you're so relieved. I woke up into a nightmare.” ― It's Kind of a Funny Story",
    "Ned Vizzini"
  ],
  [
    "They didn’t agree on much. In fact, they didn’t agree on anything. They fought all the time and challenged each other ever day. But despite their differences, they had one important thing in common. They were crazy about each other.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Have you ever been in love? Horrible isn't it? It makes you so vulnerable. It opens your chest and it opens up your heart and it means that someone can get inside you and mess you up. You build up all these defenses, you build up a whole suit of armor, so that nothing can hurt you, then one stupid person, no different from any other stupid person, wanders into your stupid life...You give them a piece of you. They didn't ask for it. They did something dumb one day, like kiss you or smile at you, and then your life isn't your own anymore. Love takes hostages. It gets inside you. It eats you out and leaves you crying in the darkness, so simple a phrase like 'maybe we should be just friends' turns into a glass splinter working its way into your heart. It hurts. Not just in the imagination. Not just in the mind. It's a soul-hurt, a real gets-inside-you-and-rips-you-apart pain. I hate love.” ― The Sandman, Vol. 9: The Kindly Ones",
    "Neil Gaiman"
  ],
  [
    "We are all different. Don’t judge, understand instead.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Not everything is about you,\" Clary said furiously.\"Possibly,\" Jace said, \"but you do have to admit that the majority of things are.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "It is not in the stars to hold our destiny but in ourselves.",
    "William Shakespeare"
  ],
  [
    "I generally avoid temptation unless I can't resist it.",
    "Mae West"
  ],
  [
    "Reader's Bill of Rights1. The right to not read 2. The right to skip pages 3. The right to not finish 4. The right to reread 5. The right to read anything 6. The right to escapism 7. The right to read anywhere 8. The right to browse 9. The right to read out loud 10. The right to not defend your tastes",
    "Daniel Pennac"
  ],
  [
    "Good books don't give up all their secrets at once.",
    "Stephen King"
  ],
  [
    "Deserves it! I daresay he does. Many that live deserve death. And some that die deserve life. Can you give it to them? Then do not be too eager to deal out death in judgement. For even the very wise cannot see all ends.” ― The Fellowship of the Ring",
    "J.R.R. Tolkien"
  ],
  [
    "I think if I've learned anything about friendship, it's to hang in, stay connected, fight for them, and let them fight for you. Don't walk away, don't be distracted, don't be too busy or tired, don't take them for granted. Friends are part of the glue that holds life and faith together. Powerful stuff.",
    "Jon Katz"
  ],
  [
    "I am a man\" he told her, \"and men do not consume pink beverages. Get thee gone woman, and bring me something brown.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "You never have to change anything you got up in the middle of the night to write.",
    "Saul Bellow"
  ],
  [
    "What the hell is that?\" I laughed.\"It's my fox hat.\"\"Your fox hat?\"\"Yeah, Pudge. My fox hat.\"\"Why are you wearing your fox hat?\" I asked.\"Because no one can catch the motherfucking fox.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "To go wrong in one's own way is better than to go right in someone else's.” ― Crime and Punishment",
    "Fyodor Dostoevsky"
  ],
  [
    "Either write something worth reading or do something worth writing.",
    "Benjamin Franklin"
  ],
  [
    "Never allow someone to be your priority while allowing yourself to be their option.",
    "Mark Twain"
  ],
  [
    "You must have chaos within you to give birth to a dancing star.",
    "Friedrich Nietzsche"
  ],
  [
    "Stop acting so small. You are the universe in ecstatic motion.",
    "Rumi"
  ],
  [
    "I was gratified to be able to answer promptly, and I did. I said I didn’t know.",
    "Mark Twain"
  ],
  [
    "I love to see a young girl go out and grab the world by the lapels. Life's a bitch. You've got to go out and kick ass.",
    "maya angelou"
  ],
  [
    "He never went out without a book under his arm, and he often came back with two.” ― Les Misérables",
    "Victor Hugo"
  ],
  [
    "Two possibilities exist: either we are alone in the Universe or we are not. Both are equally terrifying.",
    "Arthur C. Clarke"
  ],
  [
    "No one ever told me I was pretty when I was a little girl. All little girls should be told they're pretty, even if they aren't.",
    "Marilyn Monroe"
  ],
  [
    "Once on a yellow piece of paper with green lines he wrote a poemAnd he called it \"Chops\" because that was the name of his dogAnd that's what it was all aboutAnd his teacher gave him an A and a gold starAnd his mother hung it on the kitchen door and read it to his auntsThat was the year Father Tracy took all the kids to the zooAnd he let them sing on the busAnd his little sister was born with tiny toenails and no hairAnd his mother and father kissed a lotAnd the girl around the corner sent him aValentine signed with a row of X's and he had to ask his father what the X's meantAnd his father always tucked him in bed at nightAnd was always there to do itOnce on a piece of white paper with blue lines he wrote a poemAnd he called it \"Autumn\" because that was the name of the seasonAnd that's what it was all aboutAnd his teacher gave him an A and asked him to write more clearlyAnd his mother never hung it on the kitchen door because of its new paintAnd the kids told him that Father Tracy smoked cigarsAnd left butts on the pewsAnd sometimes they would burn holesThat was the year his sister got glasses with thick lenses and black framesAnd the girl around the corner laughed when he asked her to go see Santa ClausAnd the kids told him why his mother and father kissed a lotAnd his father never tucked him in bed at nightAnd his father got mad when he cried for him to do it.Once on a paper torn from his notebook he wrote a poemAnd he called it \"Innocence: A Question\" because that was the question about his girlAnd that's what it was all aboutAnd his professor gave him an A and a strange steady lookAnd his mother never hung it on the kitchen door because he never showed herThat was the year that Father Tracy diedAnd he forgot how the end of the Apostle's Creed wentAnd he caught his sister making out on the back porchAnd his mother and father never kissed or even talkedAnd the girl around the corner wore too much makeupThat made him cough when he kissed her but he kissed her anyway because that was the thing to doAnd at three a.m. he tucked himself into bed his father snoring soundlyThat's why on the back of a brown paper bag he tried another poemAnd he called it \"Absolutely Nothing\"Because that's what it was really all aboutAnd he gave himself an A and a slash on each damned wristAnd he hung it on the bathroom door because this time he didn't think he could reach the kitchen.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "It's not true that I had nothing on. I had the radio on.",
    "Marilyn Monroe"
  ],
  [
    "Is this the part where you say if I hurt her, you'll kill me?\"\"No\" Simon said, \"If you hurt Clary she's quite capable of killing you herself. Possibly with a variety of weapons.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "Turn your wounds into wisdom.",
    "Oprah Winfrey"
  ],
  [
    "So please, oh please, we beg, we pray,Go throw your TV set away,And in its place you can installA lovely bookshelf on the wall.Then fill the shelves with lots of books.” ― Charlie and the Chocolate Factory",
    "Roald Dahl"
  ],
  [
    "The important thing is not to stop questioning. Curiosity has its own reason for existence. One cannot help but be in awe when he contemplates the mysteries of eternity, of life, of the marvelous structure of reality. It is enough if one tries merely to comprehend a little of this mystery each day.—\"Old Man's Advice to Youth: 'Never Lose a Holy Curiosity.'\" LIFE Magazine (2 May 1955) p. 64",
    "Albert Einstein"
  ],
  [
    "Accept who you are. Unless you're a serial killer.” ― Seriously... I'm Kidding",
    "Ellen DeGeneres"
  ],
  [
    "Kiss me, and you will see how important I am.” ― The Unabridged Journals of Sylvia Plath",
    "Sylvia Plath"
  ],
  [
    "Life is too short to waste your time on people who don’t respect, appreciate, and value you.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "No tears in the writer, no tears in the reader. No surprise in the writer, no surprise in the reader.",
    "Robert Frost"
  ],
  [
    "I'm not saying that everything is survivable. Just that everything except the last thing is.” ― Paper Towns",
    "John Green"
  ],
  [
    "When you have eliminated all which is impossible, then whatever remains, however improbable, must be the truth.” ― The Case-Book of Sherlock Holmes",
    "Arthur Conan Doyle"
  ],
  [
    "You have your way. I have my way. As for the right way, the correct way, and the only way, it does not exist.",
    "Friedrich Wilhelm Nietzsche"
  ],
  [
    "My experience of life is that it is not divided up into genres; it’s a horrifying, romantic, tragic, comical, science-fiction cowboy detective novel. You know, with a bit of pornography if you're lucky.",
    "Alan Moore"
  ],
  [
    "Nothing that’s worthwhile is ever easy. Remember that.” ― Message in a Bottle",
    "Nicholas Sparks"
  ],
  [
    "Books may well be the only true magic.",
    "Alice Hoffman"
  ],
  [
    "You could have had anything else in the world, and you asked for me.\"She smiled up at him. Filthy as he was, covered in blood and dirt, he was the most beautiful thing she'd ever seen.\"But I don't want anything else in the world.” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "When you're struggling with something, look at all the people around you and realize that every single person you see is struggling with something, and to them, it's just as hard as what you're going through.” ― Dear John",
    "Nicholas Sparks"
  ],
  [
    "Men occasionally stumble over the truth, but most of them pick themselves up and hurry off as if nothing had happened.",
    "Winston S. Churchill"
  ],
  [
    "I wonder how many people I've looked at all my life and never seen.” ― The Winter of Our Discontent",
    "John Steinbeck"
  ],
  [
    "Happiness is a warm puppy.",
    "Charles M. Schulz"
  ],
  [
    "It is said that your life flashes before your eyes just before you die. That is true, it's called Life.” ― The Last Continent",
    "Terry Pratchett"
  ],
  [
    "Not my daughter, you bitch!” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "The simple things are also the most extraordinary things, and only the wise can see them.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "Painting is poetry that is seen rather than felt, and poetry is painting that is felt rather than seen.",
    "Leonardo da Vinci"
  ],
  [
    "Live the Life of Your Dreams: Be brave enough to live the life of your dreams according to your vision and purpose instead of the expectations and opinions of others.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Everyone sees what you appear to be, few experience what you really are.” ― The Prince",
    "Niccolò Machiavelli"
  ],
  [
    "Stories of imagination tend to upset those without one.",
    "Terry Pratchett"
  ],
  [
    "You're still trying to protect me. Real or not real,\" he whispers.\"Real,\" I answer. \"Because that's what you and I do, protect each other.” ― Mockingjay",
    "Suzanne Collins"
  ],
  [
    "You gain strength, courage and confidence by every experience in which you really stop to look fear in the face. You are able to say to yourself, 'I have lived through this horror. I can take the next thing that comes along.' You must do the thing you think you cannot do.” ― You Learn by Living: Eleven Keys for a More Fulfilling Life",
    "Eleanor Roosevelt"
  ],
  [
    "Love doesn't just sit there, like a stone, it has to be made, like bread; remade all the time, made new.” ― The Lathe of Heaven",
    "Ursula K. Le Guin"
  ],
  [
    "Religion has actually convinced people that there's an invisible man living in the sky who watches everything you do, every minute of every day. And the invisible man has a special list of ten things he does not want you to do. And if you do any of these ten things, he has a special place, full of fire and smoke and burning and torture and anguish, where he will send you to live and suffer and burn and choke and scream and cry forever and ever 'til the end of time! But He loves you. He loves you, and He needs money! He always needs money! He's all-powerful, all-perfect, all-knowing, and all-wise, somehow just can't handle money!",
    "George Carlin"
  ],
  [
    "What happens when people open their hearts?\"\"They get better.” ― Norwegian Wood",
    "Haruki Murakami"
  ],
  [
    "Each day means a new twenty-four hours. Each day means everything's possible again. You live in the moment, you die in the moment, you take it all one day at a time.” ― Legend",
    "Marie Lu"
  ],
  [
    "To be nobody but yourself in a world which is doing its best day and night to make you like everybody else means to fight the hardest battle which any human being can fight and never stop fighting.",
    "E.E. Cummings"
  ],
  [
    "Without pain, how could we know joy?' This is an old argument in the field of thinking about suffering and its stupidity and lack of sophistication could be plumbed for centuries but suffice it to say that the existence of broccoli does not, in any way, affect the taste of chocolate.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "I am very interested and fascinated how everyone loves each other, but no one really likes each other.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "You said you were going for a walk!? What kind of walk takes six hours?\"\"A long one?” ― City of Glass",
    "Cassandra Clare"
  ],
  [
    "Fantasy is a necessary ingredient in living, it's a way of looking at life through the wrong end of a telescope.",
    "Dr. Seuss"
  ],
  [
    "Stupid people are dangerous.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "If you have a garden and a library, you have everything you need.",
    "Cicero"
  ],
  [
    "The problem with the world is that the intelligent people are full of doubts, while the stupid ones are full of confidence.",
    "Charles Bukowski"
  ],
  [
    "That is part of the beauty of all literature. You discover that your longings are universal longings, that you're not lonely and isolated from anyone. You belong.",
    "F. Scott Fitzgerald"
  ],
  [
    "Don't ever tell anybody anything. If you do, you start missing everybody.",
    "J. D. Salinger"
  ],
  [
    "Many people, myself among them, feel better at the mere sight of a book.” ― Thirteen Ways of Looking at the Novel",
    "Jane Smiley"
  ],
  [
    "Imagine yourself as a living house. God comes in to rebuild that house. At first, perhaps, you can understand what He is doing. He is getting the drains right and stopping the leaks in the roof and so on; you knew that those jobs needed doing and so you are not surprised. But presently He starts knocking the house about in a way that hurts abominably and does not seem to make any sense. What on earth is He up to? The explanation is that He is building quite a different house from the one you thought of - throwing out a new wing here, putting on an extra floor there, running up towers, making courtyards. You thought you were being made into a decent little cottage: but He is building a palace. He intends to come and live in it Himself.” ― Mere Christianity",
    "C.S. Lewis"
  ],
  [
    "You cannot protect yourself from sadness without protecting yourself from happiness.",
    "Jonathan Safran Foer"
  ],
  [
    "It may be unfair, but what happens in a few days, sometimes even a single day, can change the course of a whole lifetime...” ― The Kite Runner",
    "Khaled Hosseini"
  ],
  [
    "I don't know the question, but sex is definitely the answer.",
    "Woody Allen"
  ],
  [
    "Deadlines just aren't real to me until I'm staring one in the face.” ― The Lightning Thief",
    "Rick Riordan"
  ],
  [
    "There comes a time when the world gets quiet and the only thing left is your own heart. So you'd better learn the sound of it. Otherwise you'll never understand what it's saying.” ― Just Listen",
    "Sarah Dessen"
  ],
  [
    "You have to die a few times before you can reallylive.” ― The People Look Like Flowers at Last",
    "Charles Bukowski"
  ],
  [
    "Above all, be the heroine of your life, not the victim.",
    "Nora Ephron"
  ],
  [
    "What matters in life is not what happens to you but what you remember and how you remember it.",
    "Gabriel Garcia Marquez"
  ],
  [
    "Remember when you tried to convince me to feed a poultry pie to the mallards in the park to see if you could breed a race of cannibal ducks?\" \"They ate it too,\" Will reminisced. \"Bloodthirsty little beasts. Never trust a duck.” ― Clockwork Angel",
    "Cassandra Clare"
  ],
  [
    "I lie to myself all the time. But I never believe me.” ― The Outsiders",
    "S.E. Hinton"
  ],
  [
    "What I need is the dandelion in the spring. The bright yellow that means rebirth instead of destruction. The promise that life can go on, no matter how bad our losses. That it can be good again.” ― Mockingjay",
    "Suzanne Collins"
  ],
  [
    "But luxury has never appealed to me, I like simple things, books, being alone, or with somebody who understands.",
    "Daphne du Maurier"
  ],
  [
    "Why fit in when you were born to stand out?",
    "Dr. Seuss"
  ],
  [
    "Don’t waste your time in anger, regrets, worries, and grudges. Life is too short to be unhappy.",
    "Roy T. Bennett"
  ],
  [
    "Whatever it is you're seeking won't come in the form you're expecting.",
    "Haruki Marukami"
  ],
  [
    "I have great faith in fools - self-confidence my friends will call it.” ― Marginalia",
    "Edgar Allan Poe"
  ],
  [
    "You must stay drunk on writing so reality cannot destroy you.” ― Zen in the Art of Writing: Releasing the Creative Genius Within You",
    "Ray Bradbury"
  ],
  [
    "That's the thing about books. They let you travel without moving your feet.” ― The Namesake",
    "Jhumpa Lahiri"
  ],
  [
    "Don't JustDon't just learn, experience.Don't just read, absorb.Don't just change, transform.Don't just relate, advocate.Don't just promise, prove.Don't just criticize, encourage.Don't just think, ponder.Don't just take, give.Don't just see, feel.Don’t just dream, do. Don't just hear, listen.Don't just talk, act.Don't just tell, show.Don't just exist, live.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "I do not fear death. I had been dead for billions and billions of years before I was born, and had not suffered the slightest inconvenience from it.",
    "Mark Twain"
  ],
  [
    "One day, in retrospect, the years of struggle will strike you as the most beautiful.",
    "Sigmund Freud"
  ],
  [
    "People are afraid of themselves, of their own reality; their feelings most of all. People talk about how great love is, but that’s bullshit. Love hurts. Feelings are disturbing. People are taught that pain is evil and dangerous. How can they deal with love if they’re afraid to feel? Pain is meant to wake us up. People try to hide their pain. But they’re wrong. Pain is something to carry, like a radio. You feel your strength in the experience of pain. It’s all in how you carry it. That’s what matters. Pain is a feeling. Your feelings are a part of you. Your own reality. If you feel ashamed of them, and hide them, you’re letting society destroy your reality. You should stand up for your right to feel your pain.",
    "Jim Morrison"
  ],
  [
    "Prayer is not asking. It is a longing of the soul. It is daily admission of one's weakness. It is better in prayer to have a heart without words than words without a heart.",
    "Mahatma Gandhi"
  ],
  [
    "Life is a disease: sexually transmitted, and invariably fatal.",
    "Neil Gaiman"
  ],
  [
    "Everyone should be able to do one card trick, tell two jokes, and recite three poems, in case they are ever trapped in an elevator.” ― Horseradish: Bitter Truths You Can't Avoid",
    "Lemony Snicket"
  ],
  [
    "It's a dangerous business, Frodo, going out your door. You step onto the road, and if you don't keep your feet, there's no knowing where you might be swept off to.” ― The Lord of the Rings",
    "J.R.R. Tolkien"
  ],
  [
    "There are worse crimes than burning books. One of them is not reading them.",
    "Joseph Brodsky"
  ],
  [
    "Kaz leaned back. \"What's the easiest way to steal a man's wallet?\"\"Knife to the throat?\" asked Inej.\"Gun to the back?\" said Jesper.\"Poison in his cup?\" suggested Nina.\"You're all horrible,\" said Matthias.” ― Six of Crows",
    "Leigh Bardugo"
  ],
  [
    "If you love somebody, let them go, for if they return, they were always yours. If they don't, they never were.",
    "Kahlil Gibran"
  ],
  [
    "And perhaps it is the greater grief, after all, to be left on earth when another is gone.” ― The Song of Achilles",
    "Madeline Miller"
  ],
  [
    "I think God, in creating man, somewhat overestimated his ability.",
    "Oscar Wilde"
  ],
  [
    "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.",
    "Rumi"
  ],
  [
    "Remember: the time you feel lonely is the time you most need to be by yourself. Life's cruelest irony.” ― Shampoo Planet",
    "Douglas Coupland"
  ],
  [
    "Why do you go away? So that you can come back. So that you can see the place you came from with new eyes and extra colors. And the people there see you differently, too. Coming back to where you started is not the same as never leaving.” ― A Hat Full of Sky",
    "Terry Pratchett"
  ],
  [
    "My ambition is handicapped by laziness” ― Factotum",
    "Charles Bukowski"
  ],
  [
    "You cannot swim for new horizons until you have courage to lose sight of the shore.",
    "William Faulkner"
  ],
  [
    "There are three things all wise men fear: the sea in storm, a night with no moon, and the anger of a gentle man.” ― The Wise Man's Fear",
    "Patrick Rothfuss"
  ],
  [
    "To douchebags!\" he said, gesturing to Brad. \"And to girls that break your heart,\" he bowed his head to me. His eyes lost focus. \"And to the absolute fucking horror of losing your best friend because you were stupid enough to fall in love with her.” ― Beautiful Disaster",
    "Jamie McGuire"
  ],
  [
    "I never travel without my diary. One should always have something sensational to read in the train.” ― The Importance of Being Earnest",
    "Oscar Wilde"
  ],
  [
    "If you're looking for sympathy you'll find it between shit and syphilis in the dictionary.” ― Barrel Fever: Stories and Essays",
    "David Sedaris"
  ],
  [
    "Man may have discovered fire, but women discovered how to play with it.” ― Sex and the City",
    "Candace Bushnell"
  ],
  [
    "A WOMAN SHOULD HAVE .... enough money within her control to move out and rent a place of her own even if she never wants to or needs to... A WOMAN SHOULD HAVE .... something perfect to wear if the employer or date of her dreams wants to see her in an hour... A WOMAN SHOULD HAVE ... a youth she's content to leave behind.... A WOMAN SHOULD HAVE .... a past juicy enough that she's looking forward to retelling it in her old age.... A WOMAN SHOULD HAVE ..... a set of screwdrivers, a cordless drill, and a black lace bra... A WOMAN SHOULD HAVE .... one friend who always makes her laugh... and one who lets her cry... A WOMAN SHOULD HAVE .... a good piece of furniture not previously owned by anyone else in her family... A WOMAN SHOULD HAVE .... eight matching plates, wine glasses with stems, and a recipe for a meal that will make her guests feel honored... A WOMAN SHOULD HAVE .... a feeling of control over her destiny... EVERY WOMAN SHOULD KNOW... how to fall in love without losing herself.. EVERY WOMAN SHOULD KNOW... HOW TO QUIT A JOB, BREAK UP WITH A LOVER, AND CONFRONT A FRIEND WITHOUT RUINING THE FRIENDSHIP... EVERY WOMAN SHOULD KNOW... when to try harder... and WHEN TO WALK AWAY... EVERY WOMAN SHOULD KNOW... that she can't change the length of her calves, the width of her hips, or the nature of her parents.. EVERY WOMAN SHOULD KNOW... that her childhood may not have been perfect...but it's over... EVERY WOMAN SHOULD KNOW... what she would and wouldn't do for love or more... EVERY WOMAN SHOULD KNOW... how to live alone... even if she doesn't like it... EVERY WOMAN SHOULD KNOW... whom she can trust, whom she can't, and why she shouldn't take it personally... EVERY WOMAN SHOULD KNOW... where to go... be it to her best friend's kitchen table... or a charming inn in the woods... when her soul needs soothing... EVERY WOMAN SHOULD KNOW... what she can and can't accomplish in a day... a month...and a year...",
    "Pamela Redmond Satran"
  ],
  [
    "Education is the most powerful weapon which you can use to change the world.",
    "Nelson Mandela"
  ],
  [
    "But I don’t want to go among mad people,\" Alice remarked.\"Oh, you can’t help that,\" said the Cat: \"we’re all mad here. I’m mad. You’re mad.\"\"How do you know I’m mad?\" said Alice.\"You must be,\" said the Cat, \"or you wouldn’t have come here.” ― Alice in Wonderland",
    "Lewis Carroll"
  ],
  [
    "If you are going through hell, keep going.",
    "Winston S. Churchill"
  ],
  [
    "Books are my friends, my companions. They make me laugh and cry and find meaning in life.” ― Eragon",
    "Christopher Paolini"
  ],
  [
    "It isn't what you have or who you are or where you are or what you are doing that makes you happy or unhappy. It is what you think about it.” ― How to Win Friends & Influence People",
    "Dale Carnegie"
  ],
  [
    "Angry people are not always wise.” ― Pride and Prejudice",
    "Jane Austen"
  ],
  [
    "Nothing of me is original. I am the combined effort of everyone I've ever known.” ― Invisible Monsters",
    "Chuck Palahniuk"
  ],
  [
    "It’s only after you’ve stepped outside your comfort zone that you begin to change, grow, and transform.",
    "Roy T. Bennett"
  ],
  [
    "Some tourists think Amsterdam is a city of sin, but in truth it is a city of freedom. And in freedom, most people find sin.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "As usual, there is a great woman behind every idiot.",
    "John Lennon"
  ],
  [
    "I don't trust people who don't love themselves and tell me, 'I love you.' ... There is an African saying which is: Be careful when a naked person offers you a shirt.",
    "Maya Angelou"
  ],
  [
    "I have never listened to anyone who criticized my taste in space travel, sideshows or gorillas. When this occurs, I pack up my dinosaurs and leave the room.” ― Zen in the Art of Writing: Releasing the Creative Genius Within You",
    "Ray Bradbury"
  ],
  [
    "I have found the paradox, that if you love until it hurts, there can be no more hurt, only more love.” ― Love Until It Hurts: The Work of Mother Teresa and Her Missionaries of Charity",
    "Daphne Rae"
  ],
  [
    "Resist much, obey little.” ― Leaves of Grass",
    "Walt Whitman"
  ],
  [
    "Laughter is timeless. Imagination has no age. And dreams are forever.",
    "Walt Disney"
  ],
  [
    "I like your Christ, I do not like your Christians. Your Christians are so unlike your Christ.",
    "Mahatma Gandhi"
  ],
  [
    "The difference between the almost right word and the right word is really a large matter. ’tis the difference between the lightning bug and the lightning.” ― The Wit and Wisdom of Mark Twain: A Book of Quotations",
    "Mark Twain"
  ],
  [
    "No book is really worth reading at the age of ten which is not equally – and often far more – worth reading at the age of fifty and beyond.",
    "C.S. Lewis"
  ],
  [
    "Don't let the expectations and opinions of other people affect your decisions. It's your life, not theirs. Do what matters most to you; do what makes you feel alive and happy. Don't let the expectations and ideas of others limit who you are. If you let others tell you who you are, you are living their reality — not yours. There is more to life than pleasing people. There is much more to life than following others' prescribed path. There is so much more to life than what you experience right now. You need to decide who you are for yourself. Become a whole being. Adventure.",
    "Roy T. Bennett"
  ],
  [
    "Never be afraid to raise your voice for honesty and truth and compassion against injustice and lying and greed. If people all over the world...would do this, it would change the earth.",
    "William Faulkner"
  ],
  [
    "Love does not consist of gazing at each other, but in looking outward together in the same direction.” ― Airman's Odyssey",
    "Antoine de Saint-Exupéry"
  ],
  [
    "But who prays for Satan? Who, in eighteen centuries, has had the common humanity to pray for the one sinner that needed it most?",
    "Mark Twain"
  ],
  [
    "Beneath the makeup and behind the smile I am just a girl who wishes for the world.",
    "Marilyn Monroe"
  ],
  [
    "I cannot remember the books I've read any more than the meals I have eaten; even so, they have made me.",
    "Ralph Waldo Emerson"
  ],
  [
    "Life is pain, highness. Anyone who says differently is selling something.” ― Four Screenplays with Essays: Marathon Man - Butch Cassidy and the Sundance Kid - The Princess Bride - Misery",
    "William Goldman"
  ],
  [
    "Even if you cannot change all the people around you, you can change the people you choose to be around. Life is too short to waste your time on people who don’t respect, appreciate, and value you. Spend your life with people who make you smile, laugh, and feel loved.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "They love their hair because they're not smart enough to love something more interesting.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "Time flies like an arrow; fruit flies like a banana.",
    "Anthony G. Oettinger"
  ],
  [
    "To be a Christian means to forgive the inexcusable because God has forgiven the inexcusable in you.",
    "C.S. Lewis"
  ],
  [
    "To define is to limit.” ― The Picture of Dorian Gray",
    "Oscar Wilde"
  ],
  [
    "When a man gives his opinion, he's a man. When a woman gives her opinion, she's a bitch.",
    "Bette Davis"
  ],
  [
    "That does it,\" said Jace. \"I'm going to get you a dictionary for Christmas this year.\"\"Why?\" Isabelle said.\"So you can look up 'fun.' I'm not sure you know what it means.” ― City of Ashes",
    "Cassandra Clare"
  ],
  [
    "What I want is to be needed. What I need is to be indispensable to somebody. Who I need is somebody that will eat up all my free time, my ego, my attention. Somebody addicted to me. A mutual addiction.” ― Choke",
    "Chuck Palahniuk"
  ],
  [
    "By three methods we may learn wisdom: First, by reflection, which is noblest; Second, by imitation, which is easiest; and third by experience, which is the bitterest.",
    "Confucious"
  ],
  [
    "Being crazy isn't enough.",
    "Dr. Seuss"
  ],
  [
    "It was love at first sight, at last sight, at ever and ever sight.” ― Lolita",
    "Vladimir Nabokov"
  ],
  [
    "You have power over your mind - not outside events. Realize this, and you will find strength.” ― Meditations",
    "Marcus Aurelius"
  ],
  [
    "Wow,\" Thalia muttered. \"Apollo is hot.\" \"He's the sun god,\" I said.\"That's not what I meant.” ― The Titan’s Curse",
    "Rick Riordan"
  ],
  [
    "All grown-ups were once children... but only few of them remember it.” ― The Little Prince",
    "Antoine de Saint-Exupéry"
  ],
  [
    "I like living. I have sometimes been wildly, despairingly, acutely miserable, racked with sorrow; but through it all I still know quite certainly that just to be alive is a grand thing.",
    "Agatha Christie"
  ],
  [
    "You cannot control the behavior of others, but you can always choose how you respond to it.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Be patient toward all that is unsolved in your heart and try to love the questions themselves, like locked rooms and like books that are now written in a very foreign tongue. Do not now seek the answers, which cannot be given you because you would not be able to live them. And the point is, to live everything. Live the questions now. Perhaps you will then gradually, without noticing it, live along some distant day into the answer.",
    "Rainer Maria Rilke"
  ],
  [
    "I don't want to die without any scars.” ― Fight Club",
    "Chuck Palahniuk"
  ],
  [
    "Reading was my escape and my comfort, my consolation, my stimulant of choice: reading for the pure pleasure of it, for the beautiful stillness that surrounds you when you hear an author's words reverberating in your head.” ― The Brooklyn Follies",
    "Paul Auster"
  ],
  [
    "Everything was beautiful and nothing hurt.” ― Slaughterhouse-Five",
    "Kurt Vonnegut"
  ],
  [
    "Truth is stranger than fiction, but it is because Fiction is obliged to stick to possibilities; Truth isn't.” ― Following the Equator: A Journey Around the World",
    "Mark Twain"
  ],
  [
    "The future belongs to those who believe in the beauty of their dreams.",
    "Eleanor Roosevelt"
  ],
  [
    "I don't go looking for trouble. Trouble usually finds me.” ― Take Me On",
    "Katie McGarry"
  ],
  [
    "Every child is an artist. The problem is how to remain an artist once he grows up.",
    "Pablo Picasso"
  ],
  [
    "With freedom, flowers, books, and the moon, who could not be perfectly happy?” ― De Profundis",
    "Oscar Wilde"
  ],
  [
    "Fire is catching! And if we burn, you burn with us!” ― Mockingjay",
    "Suzanne Collins"
  ],
  [
    "It hurts to let go. Sometimes it seems the harder you try to hold on to something or someone the more it wants to get away. You feel like some kind of criminal for having felt, for having wanted. For having wanted to be wanted. It confuses you, because you think that your feelings were wrong and it makes you feel so small because it's so hard to keep it inside when you let it out and it doesn't coma back. You're left so alone that you can't explain. Damn, there's nothing like that, is there? I've been there and you have too. You're nodding your head.” ― The Portable Henry Rollins",
    "Henry Rollins"
  ],
  [
    "I don't want to lose the boy with the bread.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "When he shall die,Take him and cut him out in little stars,And he will make the face of heaven so fineThat all the world will be in love with nightAnd pay no worship to the garish sun.” ― Romeo and Juliet",
    "William Shakespeare"
  ],
  [
    "A girl should be two things: classy and fabulous.",
    "Coco Chanel"
  ],
  [
    "Some people feel the rain. Others just get wet.",
    "Bob Marley"
  ],
  [
    "My daddy said, that the first time you fall in love, it changes you forever and no matter how hard you try, that feeling just never goes away.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "Loyalty to country ALWAYS. Loyalty to government, when it deserves it.",
    "Mark Twain"
  ],
  [
    "If he’s not calling you, it’s because you are not on his mind. If he creates expectations for you, and then doesn’t follow through on little things, he will do same for big things. Be aware of this and realize that he’s okay with disappointing you. Don’t be with someone who doesn’t do what they say they’re going to do. If he’s choosing not to make a simple effort that would put you at ease and bring harmony to a recurring fight, then he doesn’t respect your feelings and needs. “Busy” is another word for “asshole.” “Asshole” is another word for the guy you’re dating. You deserve a fcking phone call.",
    "Greg Behrendt"
  ],
  [
    "I will not say: do not weep; for not all tears are an evil.” ― The Return of the King",
    "J.R.R. Tolkien"
  ],
  [
    "Don't tell me the moon is shining; show me the glint of light on broken glass.",
    "Anton Chekhov"
  ],
  [
    "And, in the endThe love you takeis equal to the love you make.” ― The Beatles Illustrated Lyrics",
    "Paul McCartney"
  ],
  [
    "More smiling, less worrying. More compassion, less judgment. More blessed, less stressed. More love, less hate.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "The so-called ‘psychotically depressed’ person who tries to kill herself doesn’t do so out of quote ‘hopelessness’ or any abstract conviction that life’s assets and debits do not square. And surely not because death seems suddenly appealing. The person in whom Its invisible agony reaches a certain unendurable level will kill herself the same way a trapped person will eventually jump from the window of a burning high-rise. Make no mistake about people who leap from burning windows. Their terror of falling from a great height is still just as great as it would be for you or me standing speculatively at the same window just checking out the view; i.e. the fear of falling remains a constant. The variable here is the other terror, the fire’s flames: when the flames get close enough, falling to death becomes the slightly less terrible of two terrors. It’s not desiring the fall; it’s terror of the flames. And yet nobody down on the sidewalk, looking up and yelling ‘Don’t!’ and ‘Hang on!’, can understand the jump. Not really. You’d have to have personally been trapped and felt flames to really understand a terror way beyond falling.",
    "David Foster Wallace"
  ],
  [
    "I love people who make me laugh. I honestly think it's the thing I like most, to laugh. It cures a multitude of ills. It's probably the most important thing in a person.",
    "Audrey Hepburn"
  ],
  [
    "Beauty is terror. Whatever we call beautiful, we quiver before it.” ― The Secret History",
    "Donna Tartt"
  ],
  [
    "Percy wouldn't notice a joke if it danced naked in front of him wearing one of Dobby's hats.” ― Harry Potter and the Goblet of Fire",
    "J.K. Rowling"
  ],
  [
    "My tastes are simple: I am easily satisfied with the best.",
    "Winston S. Churchill"
  ],
  [
    "He who has a why to live for can bear almost any how.",
    "Friedrich Nietzsche"
  ],
  [
    "Books are like mirrors: if a fool looks in, you cannot expect a genius to look out.",
    "J.K. Rowling"
  ],
  [
    "If music be the food of love, play on;Give me excess of it, that, surfeiting,The appetite may sicken, and so die.That strain again! it had a dying fall:O, it came o'er my ear like the sweet sound,That breathes upon a bank of violets,Stealing and giving odour! Enough; no more:'Tis not so sweet now as it was before.O spirit of love! how quick and fresh art thou,That, notwithstanding thy capacityReceiveth as the sea, nought enters there,Of what validity and pitch soe'er,But falls into abatement and low price,Even in a minute: so full of shapes is fancyThat it alone is high fantastical.” ― Twelfth Night",
    "William Shakespeare"
  ],
  [
    "I have a theory that selflessness and bravery aren't all that different.” ― Divergent",
    "Veronica Roth"
  ],
  [
    "Simplicity, patience, compassion.These three are your greatest treasures.Simple in actions and thoughts, you return to the source of being.Patient with both friends and enemies,you accord with the way things are.Compassionate toward yourself,you reconcile all beings in the world.” ― Tao Te Ching",
    "Lao Tzu"
  ],
  [
    "You do not write your life with words...You write it with actions. What you think is not important. It is only important what you do.” ― A Monster Calls",
    "Patrick Ness"
  ],
  [
    "And now these three remain: faith, hope and love. But the greatest of these is love.” ― The Holy Bible: King James Version",
    "Anonymous"
  ],
  [
    "Like most misery, it started with apparent happiness.” ― The Book Thief",
    "Markus Zusak"
  ],
  [
    "Fiction is the truth inside the lie.",
    "Stephen King"
  ],
  [
    "My nightmares are usually about losing you. I'm okay once I realize you're here.” ― Catching Fire",
    "Suzanne Collins"
  ],
  [
    "He is half of my soul, as the poets say.” ― The Song of Achilles",
    "Madeline Miller"
  ],
  [
    "Sometimes people don't want to hear the truth because they don't want their illusions destroyed.",
    "Friedrich Nietzsche"
  ],
  [
    "It's just that I don't want to be somebody's crush. If somebody likes me, I want them to like the real me, not what they think I am. And I don't want them to carry it around inside. I want them to show me, so I can feel it too.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "I don't mind living in a man's world, as long as I can be a woman in it.” ― Marilyn: Her Life in Her Own Words: Marilyn Monroe's Revealing Last Words and Her Photographs",
    "Marilyn Monroe"
  ],
  [
    "People generally see what they look for, and hear what they listen for.” ― To Kill a Mockingbird",
    "Harper Lee"
  ],
  [
    "It's strange because sometimes, I read a book, and I think I am the people in the book.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "Why do people have to be this lonely? What's the point of it all? Millions of people in this world, all of them yearning, looking to others to satisfy them, yet isolating themselves. Why? Was the earth put here just to nourish human loneliness?” ― Sputnik Sweetheart",
    "Haruki Murakami"
  ],
  [
    "In the case of good books, the point is not to see how many of them you can get through, but rather how many can get through to you.",
    "Mortimer J. Adler"
  ],
  [
    "She generally gave herself very good advice, (though she very seldom followed it).” ― Alice’s Adventures in Wonderland / Through the Looking-Glass",
    "Lewis Carroll"
  ],
  [
    "What you seek is seeking you.",
    "Mawlana Jalal-al-Din Rumi"
  ],
  [
    "The fact that we live at the bottom of a deep gravity well, on the surface of a gas covered planet going around a nuclear fireball 90 million miles away and think this to be normal is obviously some indication of how skewed our perspective tends to be.” ― The Salmon of Doubt: Hitchhiking the Galaxy One Last Time",
    "Douglas Adams"
  ],
  [
    "She is too fond of books, and it has turned her brain.” ― Work: A Story of Experience",
    "Louisa May Alcott"
  ],
  [
    "Show me a hero, and I'll write you a tragedy.",
    "F. Scott Fitzgerald"
  ],
  [
    "Let there be spaces in your togetherness, And let the winds of the heavens dance between you. Love one another but make not a bond of love: Let it rather be a moving sea between the shores of your souls. Fill each other's cup but drink not from one cup. Give one another of your bread but eat not from the same loaf. Sing and dance together and be joyous, but let each one of you be alone, Even as the strings of a lute are alone though they quiver with the same music. Give your hearts, but not into each other's keeping. For only the hand of Life can contain your hearts. And stand together, yet not too near together: For the pillars of the temple stand apart, And the oak tree and the cypress grow not in each other's shadow.” ― The Prophet",
    "Khalil Gibran"
  ],
  [
    "Love conquers all,\" Aphrodite promised. \"Look at Helen and Paris. Did they let anything come between them?\"\"Didn't they start the Trojan War and get thousands of people killed?\"\"Pfft. That's not the point. Follow your heart.” ― The Titan’s Curse",
    "Rick Riordan"
  ],
  [
    "Everybody has a secret world inside of them. I mean everybody. All of the people in the whole world, I mean everybody — no matter how dull and boring they are on the outside. Inside them they've all got unimaginable, magnificent, wonderful, stupid, amazing worlds... Not just one world. Hundreds of them. Thousands, maybe.” ― The Sandman, Vol. 5: A Game of You",
    "Neil Gaiman"
  ],
  [
    "Life should not be a journey to the grave with the intention of arriving safely in a pretty and well preserved body, but rather to skid in broadside in a cloud of smoke, thoroughly used up, totally worn out, and loudly proclaiming \"Wow! What a Ride!” ― The Proud Highway: Saga of a Desperate Southern Gentleman, 1955-1967",
    "Hunter S. Thompson"
  ],
  [
    "There are too many books I haven’t read, too many places I haven’t seen, too many memories I haven’t kept long enough.",
    "Irwin Shaw"
  ],
  [
    "I was never really insane except upon occasions when my heart was touched.",
    "Edgar Allan Poe"
  ],
  [
    "Death must be so beautiful. To lie in the soft brown earth, with the grasses waving above one's head, and listen to silence. To have no yesterday, and no tomorrow. To forget time, to forgive life, to be at peace.” ― The Canterville Ghost",
    "Oscar Wilde"
  ],
  [
    "What is hell? I maintain that it is the suffering of being unable to love.” ― The Brothers Karamazov",
    "Fyodor Dostoevsky"
  ],
  [
    "The most important things are the hardest to say. They are the things you get ashamed of, because words diminish them -- words shrink things that seemed limitless when they were in your head to no more than living size when they're brought out. But it's more than that, isn't it? The most important things lie too close to wherever your secret heart is buried, like landmarks to a treasure your enemies would love to steal away. And you may make revelations that cost you dearly only to have people look at you in a funny way, not understanding what you've said at all, or why you thought it was so important that you almost cried while you were saying it. That's the worst, I think. When the secret stays locked within not for want of a teller but for want of an understanding ear.",
    "Stephen King"
  ],
  [
    "The nicest thing for me is sleep, then at least I can dream.",
    "Marilyn Monroe"
  ],
  [
    "It's a metaphor, see: You put the killing thing right between your teeth, but you don't give it the power to do its killing.” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "The worst part of holding the memories is not the pain. It's the loneliness of it. Memories need to be shared.” ― The Giver",
    "Lois Lowry"
  ],
  [
    "If you look for perfection, you'll never be content.” ― Anna Karenina",
    "Leo Tolstoy"
  ],
  [
    "We’re all seeking that special person who is right for us. But if you’ve been through enough relationships, you begin to suspect there’s no right person, just different flavors of wrong. Why is this? Because you yourself are wrong in some way, and you seek out partners who are wrong in some complementary way. But it takes a lot of living to grow fully into your own wrongness. And it isn’t until you finally run up against your deepest demons, your unsolvable problems—the ones that make you truly who you are—that we’re ready to find a lifelong mate. Only then do you finally know what you’re looking for. You’re looking for the wrong person. But not just any wrong person: it's got to be the right wrong person—someone you lovingly gaze upon and think, “This is the problem I want to have.”I will find that special person who is wrong for me in just the right way.” ― Daily Afflictions: The Agony of Being Connected to Everything in the Universe",
    "Andrew Boyd"
  ],
  [
    "I am not sure exactly what heaven will be like, but I know that when we die and it comes time for God to judge us, He will not ask, 'How many good things have you done in your life?' rather He will ask, 'How much love did you put into what you did?",
    "Mother Teresa"
  ],
  [
    "Fantasy is escapist, and that is its glory. If a soldier is imprisioned by the enemy, don't we consider it his duty to escape?. . .If we value the freedom of mind and soul, if we're partisans of liberty, then it's our plain duty to escape, and to take as many people with us as we can!",
    "J.R.R. Tolkien"
  ],
  [
    "No medicine cures what happiness cannot.",
    "Gabriel García Márquez"
  ],
  [
    "What is an \"instant\" death anyway? How long is an instant? Is it one second? Ten? The pain of those seconds must have been awful as her heart burst and her lungs collapsed and there was no air and no blood to her brain and only raw panic. What the hell is instant? Nothing is instant. Instant rice takes five minutes, instant pudding an hour. I doubt that an instant of blinding pain feels particularly instantaneous.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "The road to hell is paved with adverbs.” ― On Writing: A Memoir of the Craft",
    "Stephen King"
  ],
  [
    "I think... if it is true that there are as many minds as there are heads, then there are as many kinds of love as there are hearts.” ― Anna Karenina",
    "Leo Tolstoy"
  ],
  [
    "It is good to love many things, for therein lies the true strength, and whosoever loves much performs much, and can accomplish much, and what is done in love is well done.",
    "Vincent Van Gogh"
  ],
  [
    "I did then what I knew how to do. Now that I know better, I do better.",
    "Maya Angelou"
  ],
  [
    "I hate to hear you talk about all women as if they were fine ladies instead of rational creatures. None of us want to be in calm waters all our lives.” ― Persuasion",
    "Jane Austen"
  ],
  [
    "But I know, somehow, that only when it is dark enough can you see the stars.",
    "Martin Luther King, Jr."
  ],
  [
    "Books are the mirrors of the soul.” ― Between the Acts",
    "Virginia Woolf"
  ],
  [
    "Everyone seems to have a clear idea of how other people should lead their lives, but none about his or her own.” ― The Alchemist",
    "Paulo Coelho"
  ],
  [
    "Freedom is not worth having if it does not include the freedom to make mistakes.",
    "Mahatma Gandhi"
  ],
  [
    "Unbeing dead isn't being alive.",
    "E. E. Cummings"
  ],
  [
    "It kills me sometimes, how people die.” ― The Book Thief",
    "Markus Zusak"
  ],
  [
    "Do you think I am an automaton? — a machine without feelings? and can bear to have my morsel of bread snatched from my lips, and my drop of living water dashed from my cup? Do you think, because I am poor, obscure, plain, and little, I am soulless and heartless? You think wrong! — I have as much soul as you — and full as much heart! And if God had gifted me with some beauty and much wealth, I should have made it as hard for you to leave me, as it is now for me to leave you. I am not talking to you now through the medium of custom, conventionalities, nor even of mortal flesh: it is my spirit that addresses your spirit; just as if both had passed through the grave, and we stood at God's feet, equal — as we are!” ― Jane Eyre",
    "Charlotte Brontë"
  ],
  [
    "You pierce my soul. I am half agony, half hope...I have loved none but you.” ― Persuasion",
    "Jane Austen"
  ],
  [
    "Fear doesn't shut you down; it wakes you up” ― Divergent",
    "Veronica Roth"
  ],
  [
    "Will looked horrified. \"What kind of monster could possibly hate chocolate?” ― Clockwork Angel",
    "Cassandra Clare"
  ],
  [
    "Love is a fire. But whether it is going to warm your hearth or burn down your house, you can never tell.",
    "Joan Crawford"
  ],
  [
    "Don't judge each day by the harvest you reap but by the seeds that you plant.",
    "Robert Louis Stevenson"
  ],
  [
    "Life's under no obligation to give us what we expect.",
    "Margaret Mitchell"
  ],
  [
    "You do not have to be good.You do not have to walk on your kneesfor a hundred miles through the desert, repenting.You only have to let the soft animal of your body love what it loves.Tell me about despair, yours, and I will tell you mine.Meanwhile the world goes on.Meanwhile the sun and the clear pebbles of the rainare moving across the landscapes,over the prairies and the deep trees,the mountains and the rivers.Meanwhile the wild geese, high in the clean blue air,are heading home again.Whoever you are, no matter how lonely,the world offers itself to your imagination,calls to you like the wild geese, harsh and exciting –over and over announcing your placein the family of things.",
    "Mary Oliver"
  ],
  [
    "The past is a place of reference, not a place of residence; the past is a place of learning, not a place of living.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "The town was paper, but the memories were not.” ― Paper Towns",
    "John Green"
  ],
  [
    "Maybe 'okay' will be our 'always” ― The Fault in Our Stars",
    "John Green"
  ],
  [
    "Nobody can hurt me without my permission.",
    "Mahatma Gandhi"
  ],
  [
    "Nobody likes being alone that much. I don't go out of my way to make friends, that's all. It just leads to disappointment. ” ― Norwegian Wood",
    "Haruki Murakami"
  ],
  [
    "There is nothing in the world so irresistibly contagious as laughter and good humor.” ― A Christmas Carol",
    "Charles Dickens"
  ],
  [
    "I read so I can live more than one life in more than one place.",
    "Anne Tyler"
  ],
  [
    "Be careful of love. It'll twist your brain around and leave you thinking up is down and right is wrong.” ― The Battle of the Labyrinth",
    "Rick Riordan"
  ],
  [
    "because nerds like us are allowed to be unironically enthusiastic about stuff. Nerds are allowed to love stuff, like jump-up-and-down-in-the-chair-can’t-control-yourself love it. Hank, when people call people nerds, mostly what they’re saying is ‘you like stuff.’ Which is just not a good insult at all. Like, ‘you are too enthusiastic about the miracle of human consciousness’.",
    "John Green"
  ],
  [
    "And now that you don't have to be perfect, you can be good.” ― East of Eden",
    "John Steinbeck"
  ],
  [
    "You are the answer to every prayer I've offered. You are a song, a dream, a whisper, and I don't know how I could have lived without you for as long as I have.” ― The Notebook",
    "Nicholas Sparks"
  ],
  [
    "Vanity and pride are different things, though the words are often used synonymously. A person may be proud without being vain. Pride relates more to our opinion of ourselves, vanity to what we would have others think of us.” ― Pride and Prejudice",
    "Jane Austen"
  ],
  [
    "Let everything happen to youBeauty and terrorJust keep goingNo feeling is final",
    "Rainer Maria Rilke"
  ],
  [
    "I don’t know if you’ve ever felt like that. That you wanted to sleep for a thousand years. Or just not exist. Or just not be aware that you do exist. Or something like that. I think wanting that is very morbid, but I want it when I get like this. That’s why I’m trying not to think. I just want it all to stop spinning.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "Happiness is having a large, loving, caring, close-knit family in another city.",
    "George Burns"
  ],
  [
    "You haven't got a letter on yours,\" George observed. \"I suppose she thinks you don't forget your name. But we're not stupid-we know we're called Gred and Forge.” ― Harry Potter and the Sorcerer's Stone",
    "J.K. Rowling"
  ],
  [
    "Live, travel, adventure, bless, and don't be sorry.",
    "Jack Kerouac"
  ],
  [
    "People haven't always been there for me but music always has.",
    "Taylor Swift"
  ],
  [
    "The most painful thing is losing yourself in the process of loving someone too much, and forgetting that you are special too.” ― Men Without Women",
    "Ernest Hemingway"
  ],
  [
    "If pain must come, may it come quickly. Because I have a life to live, and I need to live it in the best way possible. If he has to make a choice, may he make it now. Then I will either wait for him or forget him.” ― By the River Piedra I Sat Down and Wept",
    "Paulo Coelho"
  ],
  [
    "I can feel Peeta press his forehead into my temple and he asks, 'So now that you've got me, what are you going to do with me?' I turn into him. 'Put you somewhere you can't get hurt.” ― The Hunger Games",
    "Suzanne Collins"
  ],
  [
    "None of us really changes over time. We only become more fully what we are.” ― The Vampire Lestat",
    "Anne Rice"
  ],
  [
    "Without deviation from the norm, progress is not possible.",
    "Frank Zappa"
  ],
  [
    "My dear,Find what you love and let it kill you.Let it drain you of your all. Let it cling onto your back and weigh you down into eventual nothingness.Let it kill you and let it devour your remains.For all things will kill you, both slowly and fastly, but it’s much better to be killed by a lover.~ Falsely yours",
    "Kinky Friedman"
  ],
  [
    "The truth does not change according to our ability to stomach it.",
    "Flannery O'Connor"
  ],
  [
    "The best and most beautiful things in the world cannot be seen or even touched. They must be felt with the heart",
    "Helen Keller"
  ],
  [
    "I am a badass, and I recognize that you, too, are a badass.",
    "Cassandra Clare"
  ],
  [
    "Words are, of course, the most powerful drug used by mankind.",
    "Rudyard Kipling"
  ],
  [
    "I am haunted by humans.” ― The Book Thief",
    "Markus Zusak"
  ],
  [
    "Life becomes easier and more beautiful when we can see the good in other people.",
    "Roy T. Bennett"
  ],
  [
    "Let us be grateful to the people who make us happy; they are the charming gardeners who make our souls blossom.",
    "Marcel Proust"
  ],
  [
    "It is amazing how complete is the delusion that beauty is goodness.” ― The Kreutzer Sonata",
    "Leo Tolstoy"
  ],
  [
    "Angry, and half in love with her, and tremendously sorry, I turned away.” ― The Great Gatsby",
    "F. Scott Fitzgerald"
  ],
  [
    "Peter would probably throw a party if I stopped breathing.''Well,' he says, 'I would only go if there was cake.” ― Divergent",
    "Veronica Roth"
  ],
  [
    "I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived. I did not wish to live what was not life, living is so dear; nor did I wish to practice resignation, unless it was quite necessary. I wanted to live deep and suck out all the marrow of life, to live so sturdily and Spartan-like as to put to rout all that was not life, to cut a broad swath and shave close, to drive life into a corner, and reduce it to its lowest terms, and, if it proved to be mean, why then to get the whole and genuine meanness of it, and publish its meanness to the world; or if it were sublime, to know it by experience, and be able to give a true account of it in my next excursion.",
    "Henry David Thoreau"
  ],
  [
    "The world as we have created it is a process of our thinking. It cannot be changed without changing our thinking.",
    "Albert Einstein"
  ],
  [
    "Fear cuts deeper than swords.” ― A Game of Thrones",
    "George R.R. Martin"
  ],
  [
    "Nothing is so painful to the human mind as a great and sudden change.” ― Frankenstein",
    "Mary Wollstonecraft Shelley"
  ],
  [
    "Nowadays people know the price of everything and the value of nothing.” ― The Picture of Dorian Gray",
    "Oscar Wilde"
  ],
  [
    "Each friend represents a world in us, a world possibly not born until they arrive, and it is only by this meeting that a new world is born.” ― The Diary of Anaïs Nin, Vol. 1: 1931-1934",
    "Anais Nin"
  ],
  [
    "Love does not begin and end the way we seem to think it does. Love is a battle, love is a war; love is a growing up.",
    "James A. Baldwin"
  ],
  [
    "Wrinkles should merely indicate where the smiles have been.",
    "Mark Twain"
  ],
  [
    "I felt my lungs inflate with the onrush of scenery—air, mountains, trees, people. I thought, \"This is what it is to be happy.” ― The Bell Jar",
    "Sylvia Plath"
  ],
  [
    "Music was my refuge. I could crawl into the space between the notes and curl my back to loneliness.",
    "Maya Angelou"
  ],
  [
    "Let no man pull you so low as to hate him.” ― A Knock at Midnight: Inspiration from the Great Sermons of Reverend Martin Luther King, Jr.",
    "Martin Luther King Jr."
  ],
  [
    "The truth is, unless you let go, unless you forgive yourself, unless you forgive the situation, unless you realize that the situation is over, you cannot move forward.” ― Unapologetically You: Reflections on Life and the Human Experience",
    "Steve Maraboli"
  ],
  [
    "War is what happens when language fails.",
    "Margaret Atwood"
  ],
  [
    "Do not fear to be eccentric in opinion, for every opinion now accepted was once eccentric.",
    "Bertrand Russell"
  ],
  [
    "Everything is possible. The impossible just takes longer.” ― Digital Fortress",
    "Dan Brown"
  ],
  [
    "No mourners. No funerals. Among them, it passed for 'good luck.” ― Six of Crows",
    "Leigh Bardugo"
  ],
  [
    "You probably wouldn’t worry about what people think of you if you could know how seldom they do.",
    "Olin Miller"
  ],
  [
    "It is the time you have wasted for your rose that makes your rose so important.” ― The Little Prince",
    "Antoine de Saint-Exupéry"
  ],
  [
    "Blessed is he who expects nothing, for he shall never be disappointed.",
    "Alexander Pope"
  ],
  [
    "Dwell on the beauty of life. Watch the stars, and see yourself running with them.” ― Meditations",
    "Marcus Aurelius"
  ],
  [
    "Do what is right, not what is easy nor what is popular.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "I have something I need to tell you,\" he says. I run my fingers along the tendons in his hands and look back at him. \"I might be in love with you.\" He smiles a little. \"I'm waiting until I'm sure to tell you, though.\"\"That's sensible of you,\" I say, smiling too. \"We should find some paper so you can make a list or a chart or something.\"I feel his laughter against my side, his nose sliding along my jaw, his lips pressing my ear.\"Maybe I'm already sure,\" he says, \"and I just don't want to frighten you.\"I laugh a little. \"Then you should know better.\"\"Fine,\" he says. \"Then I love you.” ― Divergent",
    "Veronica Roth"
  ],
  [
    "Friendship is the hardest thing in the world to explain. It's not something you learn in school. But if you haven't learned the meaning of friendship, you really haven't learned anything.",
    "Muhammad Ali"
  ],
  [
    "Why, sometimes I've believed as many as six impossible things before breakfast.” ― Alice in Wonderland",
    "Lewis Carroll"
  ],
  [
    "There is nothing noble in being superior to your fellow man; true nobility is being superior to your former self.",
    "Ernest Hemingway"
  ],
  [
    "Sometimes crying or laughing are the only options left, and laughing feels better right now.” ― Divergent",
    "Veronica Roth"
  ],
  [
    "Words can be like X-rays if you use them properly – they’ll go through anything. You read and you’re pierced.” ― Brave New World",
    "Aldous Huxley"
  ],
  [
    "Perhaps when we find ourselves wanting everything, it is because we are dangerously close to wanting nothing.",
    "sylvia plath"
  ],
  [
    "None but ourselves can free our minds.",
    "Bob Marley"
  ],
  [
    "Success is not how high you have climbed, but how you make a positive difference to the world.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "It's not denial. I'm just selective about the reality I accept.",
    "Bill Watterson"
  ],
  [
    "If you want to be happy, do not dwell in the past, do not worry about the future, focus on living fully in the present.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "Don't order any of the faerie food,\" said Jace, looking at her over the top of his menu. \"It tends to make humans a little crazy. One minute you're munching a faerie plum, the next minute you're running naked down Madison Avenue with antlers on your head. Not,\" he added hastily, \"that this has ever happened to me.” ― City of Bones",
    "Cassandra Clare"
  ],
  [
    "Ever had a flying burrito hit you? Well, it's a deadly projectile, right up there with cannonballs and grenades.” ― The Titan’s Curse",
    "Rick Riordan"
  ],
  [
    "In the darkness, two shadows, reaching through the hopeless, heavy dusk. Their hands meet, and light spills in a flood like a hundred golden urns pouring out of the sun.” ― The Song of Achilles",
    "Madeline Miller"
  ],
  [
    "Never say goodbye because goodbye means going away and going away means forgetting.” ― Peter Pan",
    "J.M. Barrie"
  ],
  [
    "No. I can survive well enough on my own— if given the proper reading material.” ― Throne of Glass",
    "Sarah J. Maas"
  ],
  [
    "Trust yourself. You know more than you think you do.",
    "Benjamin Spock"
  ],
  [
    "Rather than love, than money, than fame, give me truth.” ― Walden or, Life in the Woods",
    "Henry David Thoreau"
  ],
  [
    "People say nothing is impossible, but I do nothing every day.” ― Winnie-the-Pooh",
    "A.A. Milne"
  ],
  [
    "It's like everyone tells a story about themselves inside their own head. Always. All the time. That story makes you what you are. We build ourselves out of that story.” ― The Name of the Wind",
    "Patrick Rothfuss"
  ],
  [
    "Men always say that as the defining compliment, don’t they? She’s a cool girl. Being the Cool Girl means I am a hot, brilliant, funny woman who adores football, poker, dirty jokes, and burping, who plays video games, drinks cheap beer, loves threesomes and anal sex, and jams hot dogs and hamburgers into her mouth like she’s hosting the world’s biggest culinary gang bang while somehow maintaining a size 2, because Cool Girls are above all hot. Hot and understanding. Cool Girls never get angry; they only smile in a chagrined, loving manner and let their men do whatever they want. Go ahead, shit on me, I don’t mind, I’m the Cool Girl.Men actually think this girl exists. Maybe they’re fooled because so many women are willing to pretend to be this girl. For a long time Cool Girl offended me. I used to see men – friends, coworkers, strangers – giddy over these awful pretender women, and I’d want to sit these men down and calmly say: You are not dating a woman, you are dating a woman who has watched too many movies written by socially awkward men who’d like to believe that this kind of woman exists and might kiss them. I’d want to grab the poor guy by his lapels or messenger bag and say: The bitch doesn’t really love chili dogs that much – no one loves chili dogs that much! And the Cool Girls are even more pathetic: They’re not even pretending to be the woman they want to be, they’re pretending to be the woman a man wants them to be. Oh, and if you’re not a Cool Girl, I beg you not to believe that your man doesn’t want the Cool Girl. It may be a slightly different version – maybe he’s a vegetarian, so Cool Girl loves seitan and is great with dogs; or maybe he’s a hipster artist, so Cool Girl is a tattooed, bespectacled nerd who loves comics. There are variations to the window dressing, but believe me, he wants Cool Girl, who is basically the girl who likes every fucking thing he likes and doesn’t ever complain. (How do you know you’re not Cool Girl? Because he says things like: “I like strong women.” If he says that to you, he will at some point fuck someone else. Because “I like strong women” is code for “I hate strong women.”)” ― Gone Girl",
    "Gillian Flynn"
  ],
  [
    "All I ever wanted was to reach out and touch another human being not just with my hands but with my heart.” ― Shatter Me",
    "Tahereh Mafi"
  ],
  [
    "This moment will just be another story someday.” ― The Perks of Being a Wallflower",
    "Stephen Chbosky"
  ],
  [
    "You can spend minutes, hours, days, weeks, or even months over-analyzing a situation; trying to put the pieces together, justifying what could've, would've happened... or you can just leave the pieces on the floor and move the fuck on.",
    "Tupac Shakur"
  ],
  [
    "Woke up this morning with a terrific urge to lie in bed all day and read.",
    "Raymond Carver"
  ],
  [
    "I will have you without armor, Kaz Brekker. Or I will not have you at all.” ― Six of Crows",
    "Leigh Bardugo"
  ],
  [
    "What I say is, a town isn’t a town without a bookstore. It may call itself a town, but unless it’s got a bookstore, it knows it’s not foolin’ a soul.” ― American Gods",
    "Neil Gaiman"
  ],
  [
    "Sometimes you make choices in life and sometimes choices make you.” ― If I Stay",
    "Gayle Forman"
  ],
  [
    "The journey of a thousand miles begins with a single step.",
    "Lao Tzu"
  ],
  [
    "I loved her against reason, against promise, against peace, against hope, against happiness, against all discouragement that could be.” ― Great Expectations",
    "Charles Dickens"
  ],
  [
    "When love is not madness it is not love.",
    "Pedro Calderon de la Barca"
  ],
  [
    "We are not necessarily doubting that God will do the best for us; we are wondering how painful the best will turn out to be.",
    "C.S. Lewis"
  ],
  [
    "The most beautiful experience we can have is the mysterious. It is the fundamental emotion that stands at the cradle of true art and true science.” ― The World As I See It",
    "Albert Einstein"
  ],
  [
    "Sometimes fate is like a small sandstorm that keeps changing directions. You change direction but the sandstorm chases you. You turn again, but the storm adjusts. Over and over you play this out, like some ominous dance with death just before dawn. Why? Because this storm isn't something that blew in from far away, something that has nothing to do with you. This storm is you. Something inside of you. So all you can do is give in to it, step right inside the storm, closing your eyes and plugging up your ears so the sand doesn't get in, and walk through it, step by step. There's no sun there, no moon, no direction, no sense of time. Just fine white sand swirling up into the sky like pulverized bones. That's the kind of sandstorm you need to imagine.And you really will have to make it through that violent, metaphysical, symbolic storm. No matter how metaphysical or symbolic it might be, make no mistake about it: it will cut through flesh like a thousand razor blades. People will bleed there, and you will bleed too. Hot, red blood. You'll catch that blood in your hands, your own blood and the blood of others.And once the storm is over you won't remember how you made it through, how you managed to survive. You won't even be sure, in fact, whether the storm is really over. But one thing is certain. When you come out of the storm you won't be the same person who walked in. That's what this storm's all about.” ― Kafka on the Shore",
    "Haruki Murakami"
  ],
  [
    "Clouds come floating into my life, no longer to carry rain or usher storm, but to add color to my sunset sky.” ― Stray Birds",
    "Rabindranath Tagore"
  ],
  [
    "Don’t grieve. Anything you lose comes round in another form.",
    "Rumi"
  ],
  [
    "In heaven, all the interesting people are missing.",
    "Friedrich Nietzsche"
  ],
  [
    "God has no religion.",
    "Mahatma Gandhi"
  ],
  [
    "It's all right to love someone who doesn't love you back, as long as they're worth you loving them. As long as they deserve it.” ― Clockwork Angel",
    "Cassandra Clare"
  ],
  [
    "The silence depressed me. It wasn't the silence of silence. It was my own silence.” ― The Bell Jar",
    "Sylvia Plath"
  ],
  [
    "Life has no meaning. Each of us has meaning and we bring it to life. It is a waste to be asking the question when you are the answer.",
    "Joseph Campbell"
  ],
  [
    "Pursue what catches your heart, not what catches your eyes.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ],
  [
    "there is a loneliness in this world so greatthat you can see it in the slow movement ofthe hands of a clock.people so tiredmutilatedeither by love or no love.people just are not good to each otherone on one.the rich are not good to the richthe poor are not good to the poor.we are afraid.our educational system tells usthat we can all bebig-ass winners.it hasn't told usabout the guttersor the suicides.or the terror of one personaching in one placealoneuntouchedunspoken towatering a plant.” ― Love is a dog from Hell",
    "Charles Bukowski"
  ],
  [
    "I may die young, but at least I'll die smart.” ― Looking for Alaska",
    "John Green"
  ],
  [
    "Don't bend; don't water it down; don't try to make it logical; don't edit your own soul according to the fashion. Rather, follow your most intense obsessions mercilessly.",
    "Franz Kafka"
  ],
  [
    "She'd laughed, and if he could have bottled the sound and gotten drunk on it every night, he would have. It terrified him.” ― Six of Crows",
    "Leigh Bardugo"
  ],
  [
    "It is better to fail in originality than to succeed in imitation.",
    "Herman Melville"
  ],
  [
    "That's the problem with drinking, I thought, as I poured myself a drink. If something bad happens you drink in an attempt to forget; if something good happens you drink in order to celebrate; and if nothing happens you drink to make something happen.” ― Women",
    "Charles Bukowski"
  ],
  [
    "I don't want to repeat my innocence. I want the pleasure of losing it again.” ― This Side of Paradise",
    "F. Scott Fitzgerald"
  ],
  [
    "There are wounds that never show on the body that are deeper and more hurtful than anything that bleeds.” ― Mistral's Kiss",
    "Laurell K. Hamilton"
  ],
  [
    "The most beautiful people we have known are those who have known defeat, known suffering, known struggle, known loss, and have found their way out of the depths. These persons have an appreciation, a sensitivity, and an understanding of life that fills them with compassion, gentleness, and a deep loving concern. Beautiful people do not just happen.",
    "Elisabeth Kübler-Ross"
  ],
  [
    "He must have known I'd want to leave you.\"\"No, he must have known you would always want to come back.” ― Harry Potter and the Deathly Hallows",
    "J.K. Rowling"
  ],
  [
    "Books are the plane, and the train, and the road. They are the destination, and the journey. They are home.” ― How Reading Changed My Life",
    "Anna Quindlen"
  ],
  [
    "I've got a stele we can use. Who wants to do me?\"\"A regrettable choice of words,\" muttered Magnus.” ― City of Ashes",
    "Cassandra Clare"
  ],
  [
    "Beware; for I am fearless, and therefore powerful.” ― Frankenstein",
    "Mary Shelley"
  ],
  [
    "If you go home with somebody, and they don't have books, don't fuck 'em!",
    "John Waters"
  ],
  [
    "Who said nights were for sleep?",
    "Marilyn Monroe"
  ],
  [
    "I’m here. I love you. I don’t care if you need to stay up crying all night long, I will stay with you. If you need the medication again, go ahead and take it—I will love you through that, as well. If you don’t need the medication, I will love you, too. There’s nothing you can ever do to lose my love. I will protect you until you die, and after your death I will still protect you. I am stronger than Depression and I am braver than Loneliness and nothing will ever exhaust me.” ― Eat, Pray, Love",
    "Elizabeth Gilbert"
  ],
  [
    "God will not look you over for medals, degrees or diplomas but for scars.",
    "Elbert Hubbard"
  ],
  [
    "Keep GoingYour hardest times often lead to the greatest moments of your life. Keep going. Tough situations build strong people in the end.” ― The Light in the Heart: Inspirational Thoughts for Living Your Best Life",
    "Roy T. Bennett"
  ]
];

const modelName = process.env.model_name;


const points = quotes.map((quotes, idx) => ({
    id: idx,
   
    vector: {
        text: `${quotes[0]} ${quotes[1]}`,
        model: modelName || "text-embedding-3-small",
    },
    payload: {
        quotes: quotes[0],
        author: quotes[1],
    },
}));


await client.upsert("quotes", { points });