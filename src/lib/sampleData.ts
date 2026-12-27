import type { Collection, Poem } from './types';

const IMG = {
  heroBook: 'https://images.pexels.com/photos/32875258/pexels-photo-32875258.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bookRose: 'https://images.pexels.com/photos/32875251/pexels-photo-32875251.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bookSheet: 'https://images.pexels.com/photos/8356869/pexels-photo-8356869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bookTulips: 'https://images.pexels.com/photos/10604294/pexels-photo-10604294.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  typewriterPoem: 'https://images.pexels.com/photos/3928938/pexels-photo-3928938.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  typewriterNostalgia: 'https://images.pexels.com/photos/4587610/pexels-photo-4587610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  typewriterScrabble: 'https://images.pexels.com/photos/6275231/pexels-photo-6275231.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  typewriterMessage: 'https://images.pexels.com/photos/975302/pexels-photo-975302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pressedFlower: 'https://images.pexels.com/photos/1261170/pexels-photo-1261170.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  driedFlowers: 'https://images.pexels.com/photos/21937098/pexels-photo-21937098.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  notebookFlora: 'https://images.pexels.com/photos/11760826/pexels-photo-11760826.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  driedMinimal: 'https://images.pexels.com/photos/10016635/pexels-photo-10016635.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pressedFlowers2: 'https://images.pexels.com/photos/1261182/pexels-photo-1261182.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rainWindow: 'https://images.pexels.com/photos/29248081/pexels-photo-29248081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rainMoody: 'https://images.pexels.com/photos/8889107/pexels-photo-8889107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rainReflect: 'https://images.pexels.com/photos/2498128/pexels-photo-2498128.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  starsTree: 'https://images.pexels.com/photos/8628941/pexels-photo-8628941.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pinkClouds: 'https://images.pexels.com/photos/12354691/pexels-photo-12354691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  moonClouds: 'https://images.pexels.com/photos/2719301/pexels-photo-2719301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  seaStars: 'https://images.pexels.com/photos/16055507/pexels-photo-16055507.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  holdingHands: 'https://images.pexels.com/photos/10143627/pexels-photo-10143627.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  handsComfort: 'https://images.pexels.com/photos/6764091/pexels-photo-6764091.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  winterHands: 'https://images.pexels.com/photos/297997/pexels-photo-297997.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  friendsGolden: 'https://images.pexels.com/photos/1139370/pexels-photo-1139370.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  friendsPampas: 'https://images.pexels.com/photos/8445576/pexels-photo-8445576.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  journalWindow: 'https://images.pexels.com/photos/33359325/pexels-photo-33359325.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const IMAGES = IMG;

export const POEMS: Poem[] = [
  {
    id: 'the-hours-in-between',
    title: 'The Kind of Love That Stays',
    description: "Some people feel like home, even when the world doesn't.",
    content: `I never asked for perfect skies,
Or someone who could read my eyes.
I only wished for something true,
A little peace, a heart like you.

The kind of love that doesn't run,
When difficult days have just begun.
That holds your hand through silent nights,
And makes the darkest corners bright.

Not grand promises or endless flowers,
But choosing me in ordinary hours.
A thousand little things you do,
That make me fall in love anew.

And if the world should fall apart,
I'd still find shelter in your heart.
For love isn't always grand or loud,
Sometimes it's simply staying around.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Love',
    publishedAt: '2026-12-26',
    coverImage: '/images/the-kind-of-love-that-stays.jpg',
    baseLikes: 0,
    status: 'published',
    featured: true,
    collection: null,
  },
  {
    id: 'what-the-tide-knows',
    title: 'Becoming Myself Again',
    description: 'Sometimes healing means finding the person you were before everything hurt.',
    content: `I spent so long trying to be
Everything that they wanted me to be.
I changed my voice, I hid my pain,
And called it love when I felt drained.

I forgot the things that made me smile,
Walked through life on borrowed miles.
I gave away the best of me,
Just to keep someone from leaving.

But somewhere underneath it all,
A little voice refused to fall.
It whispered, "You are still in there,
Beneath the hurt, beneath the fear."

So slowly, I began to see,
That I was worth returning to me.
And though the road is long somehow,
I'm learning to love myself right now.

I'm not who I was yesterday,
But I'm becoming myself along the way.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Healing',
    publishedAt: '2026-12-26',
    coverImage: '/images/becoming-myself-again.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'small-hours',
    title: 'A Stranger in Every Room',
    description: 'For those who feel like outsiders, even among their closest people.',
    content: `I walk into a crowded room,
With conversations everywhere,
People exchanging stories,
While I pretend that I belong there.

I know their names,
I know their smiles,
I've shared their jokes,
I've stayed a while.

But somehow, there's a distance
That no one seems to see,
As if everyone has found their place,
Except the person that is me.

I try to join the conversations,
I try to find the right words,
But sometimes all my thoughts get lost
Among the voices that I've heard.

I wonder if they notice
When I slowly fade away,
Or if my absence feels the same
As if I'd never been there anyway.

It's strange to be a stranger
In places you know so well,
To have a thousand things to say
And nobody you can tell.

Maybe I'm not hard to find,
Maybe I just hide too well,
Behind the jokes, the little smiles,
And stories I don't tell.

I hope someday a conversation
Won't feel like a place to prove,
That I deserve to be included,
That I have something left to contribute.

Until then, I'll remind myself,
I don't need to fit everywhere.
Somewhere, there will be a place
Where I won't feel like a stranger there.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Loneliness',
    publishedAt: '2026-12-26',
    coverImage: '/images/a-stranger-in-every-room.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'i-hope-you-never-feel-this-way',
    title: 'I Hope You Never Feel This Way',
    description: 'For the ones who loved someone more than they loved themselves.',
    content: `I hope you never lie awake,
Replaying every small mistake.
Wondering where the magic went,
Or questioning what your love meant.

I hope you never have to hide,
The tears that gather deep inside.
Or smile when someone asks if you're okay,
While breaking a little more each day.

I hope you never wait for a call,
From someone who doesn't care at all.
Or type a message, then erase,
Because you've learned to know your place.

I hope you never give your best,
To someone who gives you less.
Or feel like love is something you must earn,
By letting your own heart slowly burn.

But if someday your heart breaks too,
I hope someone is gentle with you.
Because despite the pain you put me through,
I never wished heartbreak upon you.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Heartbreak',
    publishedAt: '2026-12-26',
    coverImage: '/images/i-hope-you-never-feel-this-way.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'anatomy-of-leaving',
    title: 'The Silence You Left Behind',
    description: 'Some goodbyes happen without anyone saying goodbye.',
    content: `I still look for you in familiar places,
In passing strangers and forgotten faces.
In songs we never finished hearing,
In all the things I stopped sharing.

Your absence has a sound of its own,
A quiet that follows me home.
I never knew silence could be this loud,
Or loneliness could feel like a crowd.

I kept the messages I should have erased,
Revisited moments time couldn't replace.
I read your words like they might explain,
How someone becomes a stranger again.

And maybe you forgot the way we were,
The little things, the love, the blur.
But I still carry what we couldn't save,
Like a letter I never had the courage to wave.

I don't miss you every single day,
But some nights, memories find their way.
And in the silence you left behind,
I meet the version of me you left to find.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Heartbreak',
    publishedAt: '2026-12-26',
    coverImage: '/images/the-silence-you-left-behind.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'sunday-with-millay',
    title: 'Somewhere Along the Way',
    description: 'We grow older without noticing how much of ourselves we leave behind.',
    content: `Somewhere along the way,
We stopped playing in the rain,
Started hiding all our feelings,
And learned to smile through pain.

We traded dreams for deadlines,
And laughter for routine,
Forgot the little things in life
That once made us feel free.

We wanted to grow up quickly,
To see what life could be,
But nobody ever told us
How lonely growing up could feel.

We started counting achievements,
Comparing where we stand,
While life kept moving quietly
Like grains of falling sand.

And sometimes I wish I could return,
Not to change a single day,
But to meet the younger version of me
Who saw magic everywhere.

I'd tell her not to hurry,
There's no race she needs to win.
That life is not just where you're going,
But all the places you've been.

And maybe growing up isn't
About having it all in place.
Maybe it's learning to accept
The beauty of an unfinished race.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Life',
    publishedAt: '2026-12-26',
    coverImage: IMG.bookSheet,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'cartography-of-sleep',
    title: 'Somewhere Between Sleep and Stars',
    description: 'For the dreams that feel more real than reality itself.',
    content: `Somewhere between sleep and stars,
I built a world that could be ours.
A place where time would move so slow,
And all the things I wished could grow.

I walked through skies of violet blue,
Found little worlds I never knew.
The moon would listen when I'd speak,
And stars would answer when I'd dream.

There were no clocks to chase the day,
No heavy thoughts to push away.
No expectations, no goodbyes,
Just endless skies and butterflies.

I met the person I could be,
The one who wasn't afraid to dream.
She laughed without a reason why,
And never questioned reaching for the sky.

But morning came, as mornings do,
And painted everything a different hue.
The world I built began to fade,
Like distant stars before the day.

Still, somewhere deep inside my mind,
That little universe I left behind
Reminds me that there's more to see,
Than everything reality lets me be.

So every night, before I sleep,
I visit worlds I get to keep.
For dreams may disappear with light,
But they make the darkness feel alright.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Dreams',
    publishedAt: '2026-12-26',
    coverImage: IMG.moonClouds,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'for-the-girls-at-the-laundromat',
    title: 'The People Who Feel Like Home',
    description: "Some people aren't related by blood, yet somehow become family.",
    content: `We met without a reason,
Became friends without a plan,
Started sharing little secrets,
And somehow, here we stand.

From laughing at the stupidest things,
To conversations without ends,
From sharing dreams and silly fears,
To finding comfort through the years.

You know the stories I don't tell,
The days I don't feel quite so well.
You notice when my smile isn't right,
And somehow make the darkness light.

We don't need perfect photographs,
Or expensive gifts and fancy plans.
Sometimes all we really need,
Is someone who understands.

And if the years should take us far,
To different places, different stars,
I hope you always know it's true,
A part of home will stay with you.

Because some people come and go,
But some become a part of your soul.
And if someone asks what friendship means,
I'll think of you and all our memories.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Friendship',
    publishedAt: '2026-12-26',
    coverImage: IMG.friendsGolden,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'things-i-meant-to-say',
    title: 'All the Words I Never Said',
    description: 'Some words stay with us long after the moment to say them has passed.',
    content: `I had a thousand things to tell you,
But silence always came first.
I kept my feelings folded carefully,
Afraid of making everything worse.

I wanted to tell you that I missed you,
That your absence felt too loud.
That even in the busiest places,
I somehow never felt around a crowd.

I wanted to ask you to stay,
But pride stood quietly in the way.
I wanted to say you mattered,
But let another moment slip away.

There were apologies I never offered,
And questions I never asked.
There were feelings I kept hidden,
Behind a smile I wore like a mask.

And now the moments have become memories,
The conversations have turned to air.
I still remember everything I wanted to say,
Even though you'll never hear.

Perhaps silence protected me,
Perhaps it cost me something too.
Because the hardest words to carry
Are the ones I never said to you.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Unspoken Words',
    publishedAt: '2026-12-26',
    coverImage: IMG.typewriterMessage,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'still-life-with-repair',
    title: 'Let It Find Its Way Out',
    description: "You don't have to be strong every single day.",
    content: `Let yourself cry when mornings hurt,
When memories fall like autumn dirt.
Don't force a smile to hide the ache,
Or pretend your heart will never break.

Let the tears come, let them fall,
You don't have to explain it all.
Some wounds need time, some need space,
Some need nothing but a little grace.

You don't have to heal by Friday,
Or find your happiness by Sunday.
There is no clock for feeling whole,
No perfect timeline for the soul.

And when the world tells you to move on,
Remember healing isn't something you turn on.
Take your time, breathe through the pain,
Even after storms, flowers bloom again.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Healing',
    publishedAt: '2026-12-26',
    coverImage: '/images/let-it-find-its-way-out.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'overture',
    title: 'Almost, But Never Us',
    description: 'For the people who lived in our hearts but never in our lives.',
    content: `We had a thousand conversations,
But never made a single confession.
A thousand glances, carefully disguised,
And feelings hidden behind ordinary replies.

You were the chapter I couldn't complete,
The familiar face I wished to meet.
The almost-touch, the words unsaid,
The countless dreams inside my head.

Perhaps in another life, somehow,
We wouldn't have to wonder how.
Perhaps we'd get the chance to be
More than strangers pretending to be.

But here we are, just passing through,
With all the things I never told you.
And though our story never came to be,
A little part of you remains with me.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Love',
    publishedAt: '2026-12-26',
    coverImage: '/images/almost-but-never-us.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: 'letters-to-no-one',
  },
  {
    id: 'if-love-had-a-language',
    title: 'If Love Had a Language',
    description: 'Some feelings are too beautiful to fit into words.',
    content: `If love had a language of its own,
It wouldn't need a voice or tone.
It would live in the way eyes meet,
In quiet moments, soft and sweet.

It would speak through midnight calls,
Through little notes on bedroom walls.
Through remembering the smallest things,
And finding joy in what tomorrow brings.

It wouldn't ask for perfect lines,
Or count the hours, days, and times.
It would understand the things we hide,
And sit with us through every tide.

Perhaps love isn't meant to be explained,
Or measured by the joy and pain.
Perhaps it's something we simply feel,
A quiet truth, a thing so real.

And if no words could ever do,
I'd let my silence speak to you.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Love',
    publishedAt: '2026-12-26',
    coverImage: '/images/if-love-had-a-language.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'when-i-learn-to-let-you-go',
    title: 'When I Learn to Let You Go',
    description: 'For the love that taught us how to leave.',
    content: `I kept your memories like pressed flowers,
Hiding them away for lonely hours.
Afraid that time would make them fade,
Afraid of the choices I never made.

I held onto words you didn't say,
And waited for another yesterday.
I searched for reasons, tried to understand,
Why forever slipped right through my hands.

But love shouldn't feel like begging to stay,
Or losing yourself along the way.
It shouldn't leave you questioning your worth,
Or make you feel alone on this earth.

So I'll let the memories gently rest,
Even the ones I loved the best.
Not every goodbye means love was wrong,
Some hearts just teach us to become strong.

And someday, when I think of you,
I'll smile at all that we've been through.
For losing you helped me finally see,
That I deserve the love I give so freely.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Love',
    publishedAt: '2026-12-26',
    coverImage: '/images/when-i-learn-to-let-you-go.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'the-weight-of-birds',
    title: "Life Doesn't Come With Instructions",
    description: "Nobody really knows what they're doing, and perhaps that's okay.",
    content: `Nobody handed me a map,
Or told me where to start,
No instructions for the journey,
No answers for the heart.

Some days I feel so certain,
Like I finally know the way,
Other days I'm questioning
Every choice I made yesterday.

I watch the world keep moving,
Everyone seems to know their place,
While I'm still figuring out
The meaning of my own pace.

I've made mistakes I can't undo,
Missed chances I still regret,
Met people who changed everything,
And some I'd rather forget.

But maybe life was never meant
To follow a perfect plan.
Maybe it's about discovering
Just how much we understand.

So I'll take the road before me,
Even if I cannot see,
What the next page holds for me,
Or who I'm meant to be.

Because life doesn't come with instructions,
And perhaps that's how it's meant to be.
We're all just learning as we go,
Writing our own stories.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Life',
    publishedAt: '2026-12-26',
    coverImage: '/images/life-doesnt-come-with-instructions.png',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'unsent',
    title: 'If Only You Could Read My Mind',
    description: 'For the feelings that never find their way into conversations.',
    content: `If only you could read my mind,
You'd find your name in quiet places,
In unfinished thoughts and midnight dreams,
In memories with familiar faces.

You'd know how many times I've paused,
Before replying to your name.
How ordinary conversations
Never quite felt the same.

You'd know the things I almost told you,
The questions hidden in my eyes.
The little hopes I kept alive,
Behind a thousand small replies.

I'd tell you that your presence mattered,
More than I ever let you see.
That sometimes all I really wanted
Was for you to understand me.

But minds don't speak, and eyes can lie,
And feelings don't always find a way.
So I'll keep these thoughts beside me,
For another quiet day.

And if you ever wonder
What I couldn't bring myself to do,
Know that there was so much more
Behind the words I gave to you.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Unspoken Words',
    publishedAt: '2026-12-26',
    coverImage: IMG.driedMinimal,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
];

export const COMMUNITY_POEMS: Poem[] = [
  {
    id: 'the-loneliness-no-one-sees',
    title: 'The Loneliness No One Sees',
    description: 'Sometimes being alone is not about the absence of people, but the absence of connection.',
    content: `There are people all around me,
Yet somehow, I am alone,
Surrounded by familiar faces,
Still searching for my own.

My phone is always in my hand,
Yet silence fills the screen,
So many names I could reach for,
But none who'd ask what I mean.

I laugh when everyone's laughing,
I smile when someone smiles,
I answer, "am doing perfect",
And hide behind the lies.

I miss the days when friendships
Didn't need a reason to stay,
When "Are you okay?" was genuine,
Not something people say.

Some people didn't leave suddenly,
They simply drifted away.
A little less talking,
A little less every day.

I don't miss being surrounded,
I miss being understood,
I miss having someone who'd stay
Even when I wasn't good.

Someone who could hear my silence
And know what it would say,
Someone who wouldn't disappear
When I had a difficult day.

Because loneliness isn't always
An empty room at night.
Sometimes it's having everyone
And still feeling out of sight.

Sometimes it's typing a message,
Then deleting it instead,
Because you don't know who to call
When your heart feels heavy in your head.

But maybe loneliness has taught me
What I couldn't learn before.
That losing people doesn't mean
I am worth any less than before.

Maybe one day I'll find people
Who don't make me question my place,
Who stay without being asked,
Who feel like a familiar space.

Until then, I'll keep walking,
Even on nights I feel alone.
I'll learn to sit with my silence
And slowly make it home.

Because perhaps being alone
Is not the same as being lost.

And perhaps the person
I've been waiting for
Was never someone else.

Perhaps,
I've been waiting
To find myself.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Loneliness',
    publishedAt: '2026-12-26',
    coverImage: IMG.rainReflect,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'morning-ritual',
    title: 'The Beauty of Ordinary Days',
    description: 'Perhaps happiness was never hiding in extraordinary things.',
    content: `Maybe happiness is waking up
To sunlight on your wall,
A familiar voice across the room,
Or hearing someone call.

Maybe it's a cup of coffee,
A song you haven't heard in years,
A random little conversation,
Or laughing until you have tears.

Maybe it's watching evening skies,
As the day slowly turns to gold,
Or finding comfort in a story
You've read a thousand times before.

We spend our lives chasing moments,
Waiting for something grand,
For perfect days and perfect places,
For a life we've carefully planned.

But while we're busy looking forward,
The present quietly slips away.
And all those little ordinary things
Were beautiful in their own way.

So here's to unremarkable mornings,
To imperfect afternoons,
To peaceful nights and simple joys,
And unexpected little blooms.

Perhaps life was never asking
For a story worthy of a screen.
Perhaps the greatest kind of happiness
Lives in the things we've always seen.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Life',
    publishedAt: '2026-12-26',
    coverImage: '/images/the-beauty-of-ordinary-days.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'letters-to-my-anger',
    title: 'I Forgive the Girl I Used to Be',
    description: 'For every version of yourself you once blamed.',
    content: `I forgive the girl who stayed too long,
Who mistook her silence for being strong.
Who made excuses for the pain,
And waited for the sun through endless rain.

I forgive her for the tears she hid,
For all the things she never did.
For trusting hearts that weren't sincere,
For letting go of things she held dear.

She didn't know what I know now,
She did her best; I understand how.
She loved with everything she had,
Even when the ending turned out sad.

I wish I could go back in time,
And tell her she was doing fine.
That she deserved a softer place,
A kinder world, a little grace.

So here's to her, the girl I knew,
Who made it through what she went through.
I won't regret the person I've been,
She's the reason I can begin again.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Healing',
    publishedAt: '2026-12-26',
    coverImage: '/images/i-forgive-the-girl-i-used-to-be.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'the-stars-are-on-our-side',
    title: "The Life I Haven't Lived Yet",
    description: "For the person you are becoming and the life you're quietly dreaming of.",
    content: `There's a life I've never lived,
A thousand things I haven't tried,
A version of me somewhere ahead,
With open doors and skies so wide.

I dream of mornings without fear,
Of finally knowing why I'm here.
Of doing things I once thought hard,
Of making it despite the odds.

I dream of places yet unknown,
Of finding somewhere I call home.
Of conversations under city lights,
And little adventures on quiet nights.

I dream of making someone proud,
Of standing tall among the crowd.
Of looking back at all I've been,
And loving every place I've seen.

Perhaps the road won't be so kind,
Perhaps I'll lose my way sometimes.
Perhaps the dreams I hold today,
Will change as I grow along the way.

But I don't need to know it all,
Or have the courage never to fall.
I only need to take one start,
And carry these dreams inside my heart.

Because somewhere, beyond today,
A life is waiting along the way.
And though I've never seen it yet,
It's the most beautiful thing I've met.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Dreams',
    publishedAt: '2026-12-26',
    coverImage: IMG.starsTree,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'the-empty-chair-is-still-warm',
    title: 'An Unsent Message',
    description: 'For all the conversations that happened only in our minds.',
    content: `I typed your name tonight,
Then stared at the screen,
Wondering if you still remember
The person I used to be.

I had so much to tell you,
About the things that changed,
The little victories I celebrated,
The days that felt strange.

I wanted to tell you I was tired,
But not the kind that sleep could heal.
I wanted someone to listen,
Someone who would understand how I feel.

But the message stayed unfinished,
The words were left unsent,
I couldn't find a reason
For a conversation that had already ended.

It's funny how we keep
A place for people in our minds,
Even when they've slowly become
A memory we cannot rewind.

Sometimes I don't miss the person,
I miss the comfort that they knew,
The freedom of being myself
Without explaining what I was going through.

And maybe that's the hardest part,
Not that people come and go,
But that after sharing everything,
You become someone they don't know.

So I'll close the chat tonight,
And let the silence stay,
Some conversations aren't meant to happen,
Some feelings have no place to go away.

And maybe someday, somewhere,
I'll find a heart that understands,
Where I won't have to write and erase,
Or wonder if I'm wanted.

Until then, these words will stay with me,
Like letters nobody will see.
Some messages are never sent,
But that doesn't mean they meant less to me.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Loneliness',
    publishedAt: '2026-12-26',
    coverImage: '/images/an-unsent-message.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'orchard',
    title: "We Were Young, Weren't We?",
    description: 'For the friends who made childhood feel like forever.',
    content: `We had no plans, no responsibilities,
Just endless talks and silly memories.
We laughed at things that weren't even funny,
And thought those days would last forever, somehow.

We shared our lunches, shared our dreams,
Made little jokes and secret schemes.
The smallest moments felt so grand,
With nothing more than a friend's hand.

We never knew how quickly time would fly,
Or how many goodbyes we'd have to try.
One day we were together every day,
The next, life slowly pulled us away.

Now conversations turn into greetings,
And memories replace our daily meetings.
We say we'll meet, we say we'll call,
But somehow the days keep passing by us all.

I wonder if you remember too,
The little things we used to do.
The endless laughter, the careless days,
When friendship was our favourite place.

If I could return for just one day,
I'd choose those ordinary moments anyway.
Not to change a single thing we've been through,
But to be that younger me, laughing with you.

Because growing up was never the plan,
But I'm glad I had you when I began.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Friendship',
    publishedAt: '2026-12-26',
    coverImage: IMG.friendsPampas,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'whispered',
    title: 'The Conversations in My Head',
    description: 'Some conversations happen a thousand times, but never once out loud.',
    content: `I've had conversations with you
That you've never been a part of.
I've answered questions you never asked,
And explained the things I never thought of.

I've imagined how you'd react,
What you'd say if you only knew.
I've rehearsed a hundred endings,
And none of them included goodbye from you.

Sometimes I tell you that I'm angry,
Sometimes I tell you that I care.
Sometimes I ask you why you left,
And sometimes I wish you'd still be there.

I've created moments in my head,
Where everything finally makes sense.
Where I say everything I wanted,
Without building another defence.

But morning comes, the thoughts grow quiet,
And reality returns again.
I'm left with all these conversations,
And feelings I cannot explain.

Perhaps one day I'll stop rehearsing,
Stop searching for words that never came.
Perhaps I'll learn that not every story
Needs another person to explain.

Until then, I'll let the silence be,
And make some peace with what I couldn't say.
Not every conversation needs an answer,
Not every feeling needs to stay.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Unspoken Words',
    publishedAt: '2026-12-26',
    coverImage: '/images/the-conversations-in-my-head.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'after-the-thaw',
    title: 'Some Things Are Meant to End',
    description: 'Not everything you lose is meant to be found again.',
    content: `I used to think that endings meant
A life of wondering what they meant.
That every goodbye left a scar,
And every lost thing stayed too far.

I held onto what had disappeared,
Afraid of change, afraid of fear.
I kept old chapters by my side,
As though the past could be denied.

But seasons change and rivers flow,
And sometimes love means letting go.
Not every person is meant to stay,
Not every dream will find its way.

Some doors close so others can begin,
Some losses make room to breathe again.
And though goodbyes may hurt for a while,
One day you'll look back and smile.

For endings aren't always defeat,
Sometimes they're where new beginnings meet.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Healing',
    publishedAt: '2026-12-26',
    coverImage: '/images/some-things-are-meant-to-end.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'her-hands-were-globes',
    title: 'Keep Going, Even Slowly',
    description: "You don't have to have everything figured out to keep moving forward.",
    content: `There will be days you question
If you're moving anywhere,
When all the roads look endless,
And life doesn't seem fair.

There will be nights of wondering
If your efforts mean a thing,
When everyone seems to be flying,
And you're still learning how to spread your wings.

You'll watch some people reach their dreams,
While yours are taking time,
And wonder if you're falling behind
Or simply waiting for your time.

But listen, life is not a race,
And you don't owe the world a pace.
Some flowers bloom in early spring,
Some wait until the winds bring spring.

You are allowed to take a break,
To lose your way, to make mistakes.
You are allowed to start again,
To grow through sunshine and through rain.

So keep going, even slowly,
Even when the path feels long.
You don't need to feel fearless,
You just need to carry on.

And someday you'll look back and see,
The person you were meant to be,
Was built through every little try,
Through every tear you didn't let define your life.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Life',
    publishedAt: '2026-12-26',
    coverImage: IMG.winterHands,
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
  {
    id: 'i-told-the-mirror',
    title: "One Day, It Won't Hurt Like This",
    description: 'For the days when getting through the day is enough.',
    content: `One day, you'll wake without the weight,
Without rehearsing what you hate.
The memories won't disappear,
But they won't feel so heavy here.

One day, the songs you couldn't hear,
Will play without bringing tears.
The places that you used to avoid,
Will hold new memories you've enjoyed.

You'll laugh again without pretending,
And find that life is still worth mending.
You'll meet yourself in little ways,
And fall in love with ordinary days.

You'll understand why some things broke,
Why certain hearts were never home.
And all the nights you thought you'd drown,
Will become the strength that keeps you grounded.

So if today is all you can survive,
That's still a beautiful way to be alive.
You don't need to have it figured out,
Just trust the life you're growing about.

One day, you'll look at who you've been,
And feel proud of the strength within.`,
    author: 'Nasreen',
    authorId: 'admin',
    authorType: 'owner',
    category: 'Healing',
    publishedAt: '2026-12-26',
    coverImage: '/images/one-day-it-wont-hurt-like-this.jpg',
    baseLikes: 0,
    status: 'published',
    featured: false,
    collection: null,
  },
];

export const ALL_PUBLISHED_POEMS = [...POEMS, ...COMMUNITY_POEMS];

export const PENDING_SUBMISSIONS: Poem[] = [
];

export const COLLECTIONS: Collection[] = [
  {
    slug: 'letters-to-no-one',
    title: 'Letters to No One',
    subtitle: 'Poems for the people who never heard them.',
    coverImage: IMG.typewriterNostalgia,
  },
  {
    slug: 'salt-and-light',
    title: 'Salt and Light',
    subtitle: 'On the sea, on mending, on staying.',
    coverImage: IMG.seaStars,
  },
  {
    slug: 'pressed-between-pages',
    title: 'Pressed Between Pages',
    subtitle: 'Small flowers of the everyday, kept flat and forever.',
    coverImage: IMG.pressedFlowers2,
  },
];
