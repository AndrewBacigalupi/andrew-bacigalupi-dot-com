---
title: "Harmony Across Disciplines: The History, Science, and Math Behind Musical Tuning"
date: 2026-12-14
---

*This paper was written for Tufts EM52: Technical Writing*. 

I was originally introduced to musical tuning - piano tuning - by my grandfather, an unbelievably talented lover of music and not-lover of mathematics. As a mathematics student myself, I see this paper as a collaboration with him analogous to the collaboration between musicians, mathematicians, physicists, and even historians that was so vital to the development of musical tuning. Thanks, Grandpa.

## 1.0 Music Theory Background

Before diving into the math and science of musical tuning, it is important to understand a few basic concepts in music theory. Whether it is melodies we sing in the car, rhythms we tap out on a table, or harmonies we play with instruments, the music we love has been rigorously systematized by musicians throughout history. In Western music theory, pitches are arranged in a repeating cycle of twelve semitones, also called half steps, which are the smallest intervals on most instruments. On a piano, for example, each individual key is a semitone above the note below it (to the left of it). Naturally, an interval of two half steps is called a whole step. After twelve semitones, the cycle restarts with the same note name, one octave higher: the note twelve semitones above A is also called A.

The most important concept for musical tuning is the interval, the distance between two notes, such as a major third (four semitones) or a perfect fifth (seven semitones). Intervals can be thought of as additive distances, but most of this article will refer to them in multiplicative ratios. For example, to jump up a fifth interval, we can multiply the starting frequency by $\frac{3}{2}$ instead of adding 7 semitones. Each of these intervals has a distinctive sound and role in musical harmony, evoking feelings of sadness, triumph, tension, or resolution. Many intervals have names before their numerical value, such as major or minor, to differentiate notes that are a semitone apart and denote the scale of which they are a part. Most of these specific versions of intervals are not important to understanding musical tuning.

## 2.0 Foundations of Harmony and Sound

### 2.1 Observations of Pythagoras

Among other endeavors around 500 B.C., Greek philosopher and polymath Pythagoras studied an early form of acoustics, especially as it related to the sound produced by musical instruments. He observed that the pitch produced by a string is inversely proportional to its length. That is, a longer string will produce a lower pitch than a shorter string. Guitar players, for example, make clear use of this property, shortening and lengthening their strings by pressing down in different places on the fretboard to produce different pitches. As we now fully understand, a longer string vibrates to form waves with a lower frequency. Frequency is measured in Hertz (Hz), and represents the number of wave periods, or cycles, per second.

### 2.2 Origins of Consonance

One of Pythagoras' most important observations was about what made a given harmony, a combined sound of two or more notes, pleasing to the human ear. We call such intervals **consonant**. We refer to displeasing intervals as **dissonant**. Pythagoras noticed that the frequencies of beautiful intervals could be described by a ratio of relatively small integers. For example, two strings with a 2:1 ratio in length, and therefore a 1:2 ratio in frequency, produce the interval we know as an octave. Two strings with a 3:2 ratio in length produce a perfect fifth, one of the most powerful and beautiful harmonies in all of music. A ratio of 4:3 is a perfect fourth, often used in music near a fifth interval. All of these intervals are featured in all types of music, including religious hymns, ballads, and pop and rock songs.

It is not immediately obvious why ratios of small integers should necessarily produce sounds that are pleasing to the human ear, or why ratios of large integers should be displeasing. The answer comes from the physics of sound waves. When two waves pass through the same medium, like the sound waves produced from two strings of different lengths, their interaction is called **interference**. If two waves are in phase, or their peaks and valleys align, they constructively interfere. This means they combine to amplify each other and get louder. Waves that are out of phase cancel each other out, resulting in a quieter sound.

Two waves with a small integer frequency ratio align more often. For example, a perfect fifth interval $\left(\frac{3}{2}\right)$ takes 6 cycles to align both waves back at their starting point (the least common multiple of 3 and 2 is 6). Listeners hear a consistent, stable, and mostly constructive interaction between the two waves, which we interpret as consonance. For ratios of large integers, the two wave cycles will align far less frequently or never exactly. For example, if two waves have frequency ratio $\frac{81}{64}$, their least common multiple is $5{,}184$, meaning it takes significantly longer for their cycles to realign. This creates an unstable, beat-like pattern of repetitive loudening and softening. We interpret this wobble of constructive and destructive interference as dissonance.

The overarching goal of musical tuning, therefore, is to ensure this desired harmony can be produced by musical instruments. It will quickly become clear that this is more difficult to accomplish than it may seem.

## 3.0 Historical Tuning Systems

### 3.1 Pythagorean Tuning and the Pythagorean Comma

The first tuning system we will discuss is Pythagorean tuning. Pythagorean tuning centers around the two most foundational intervals in music: the octave and the fifth. To tune a piano using Pythagorean tuning, first a note has to be set to a known, correct tone. It is standard for the middle A note on a piano to be 440 Hz. From there, the octaves above and below this note are set to the ideal $2{:}1$ ratio. Then, the chain of 12 fifths is tuned all the way along the piano. The 12th and final fifth turns out to be the same note as the seventh and final octave. However, when the tuner reaches the 12th fifth, its correct $3{:}2$ ratio will produce a different tone than the $2{:}1$ octave ratio that was already set for that note.

Why? The ratios that align with human enjoyment of sound, namely fifths and octaves, do not necessarily work together mathematically. To demonstrate this idea, we can compare seven stacked octaves to twelve stacked fifths. By stacked intervals, we mean the repeated application of a particular ratio. Starting at some frequency $f$, one stacked fifth would result in frequency $\frac{3}{2}f$, six stacked fifths would be $\left(\frac{3}{2}\right)^6 f$, and two stacked octaves would be $2^2 f = 4f$. Using this idea and $f = 1$ for simplicity:

$$
\begin{aligned}
\text{7 Octaves:} \quad & 2^7 = 128 \\
\text{12 Fifths:} \quad & \left(\frac{3}{2}\right)^{12} \approx 129.75
\end{aligned}
$$

This discrepancy is known as the **Pythagorean comma**. The word comma means "small segment" or "cut-off piece," and is commonly used to describe the error between tones in musical tuning. While a tuner can decide which notes on an instrument are out of tune, this error means that some notes have to be out of tune. To address this problem, Pythagorean tuning limits all of the error to just one interval, which ensures that all other intervals on the instrument are pure. This badly out-of-tune interval is nicknamed the **wolf fifth**, or wolf interval, because of the way it "howls" when played. Historically, the wolf fifth was chosen to be between A-flat and E-flat, or sometimes B and G-flat, because it was less common to play music in these keys. This interval had to be completely avoided by musicians using instruments tuned using Pythagorean tuning, limiting their freedom to play and write music in all regions of an instrument.

### 3.2 Just Intonation

The tuning system known as **just intonation** improved on Pythagorean tuning by focusing on mathematically ideal ratios for more intervals. The Roman astronomer Ptolemy, in the 2nd century CE, popularized the idea of utilizing simple and relatively small integer ratios produced from the harmonic series for tuning.

When a sound wave is produced, a complex wave is formed, which includes many waves with integer multiples of the original wave's frequency, called overtones, or partials. The original wave is called the fundamental, or first harmonic, the wave with twice the frequency is the second harmonic, and so on. A new set of pure ratios can be constructed by pairing each harmonic with the harmonic that precedes it: first and second harmonic form a $2{:}1$ octave, second and third harmonic produce a $3{:}2$ fifth, third and fourth harmonic produce a $4{:}3$ fourth, and the fourth and fifth harmonic produce a $5{:}4$ major third.

Instead of setting fifths and octaves and then tuning the rest of the notes using that backbone like Pythagorean tuning, just intonation views each interval as more independent, focusing on setting harmonically pure ratios in every key. However, similar in concept to the Pythagorean comma, pure ratios from different starting notes don't necessarily always align. For example, E is a third above C but also a fifth above A. The mathematically pure ratios for a fifth above A and a third above C may not both produce the same resulting frequency for E, so the purity of one of the intervals must be sacrificed. The error produced by just intonation is called the **syntonic comma**, which has a ratio of $\frac{81}{80}$. This ratio quantifies where Pythagorean tuning and just intonation differ: a Pythagorean major third is $\frac{81}{64}$, while a major third under just intonation is $\frac{5}{4} = \frac{80}{64}$.

More importantly, the syntonic comma quantifies one of the biggest side effects of just intonation: there are two whole steps with different ratios. This means that scales (which are comprised of a series of steps, typically one, two, or three semitones in size) have slightly inconsistent intervals. One of the whole steps has a ratio of $\frac{9}{8}$, and one has a ratio of $\frac{10}{9}$. These two differ by the syntonic comma, and cause each key to sound slightly different based on where these intervals fall, preventing modulation, or deliberate changes in key, from sounding even and in tune.

Although just intonation doesn't solve the problem of the Pythagorean comma, the new system improves upon Pythagorean tuning by focusing on harmonic ratios within each key, meaning seconds, thirds, and sixths are now mathematically pure. However, prioritizing these intervals results in the syntonic comma, a new form of error that causes two different whole step interval sizes and inconsistency between keys.

### 3.3 Meantone Temperament

The Baroque musical period, which spanned the 17th and 18th centuries, brought a shift away from the Medieval musical traditions centered around fourths, fifths, and single melody lines. Baroque music favored major and minor tonal systems and layered harmony, which relied heavily on triads (chords of three notes) and therefore major and minor thirds.

Unlike Pythagorean tuning and just intonation, which are systems of tuning, **meantone** is a type of *temperament*, or deliberate alteration (tempering) of certain tones in order to preserve certain other intervals. In this case, meantone temperament was created to preserve the major third (one of the three notes in a major triad). In **quarter-comma meantone temperament**, the most commonly used variation, each fifth interval was tempered by a quarter of the syntonic comma. In terms of ratios, which are multiplicative and not additive, this is equivalent to reducing a fifth interval by a factor of the fourth root of the syntonic comma.

To produce a major third under quarter-comma meantone, we first stack four fifths, each now tempered by the fourth root of the syntonic comma, $\sqrt[4]{\frac{80}{81}}$:

$$
\begin{aligned}
\left(\frac{3}{2}\cdot\sqrt[4]{\frac{80}{81}}\right)^4 &= \left(\frac{3}{2}\right)^4 \cdot \frac{80}{81} \\
&= \frac{81 \cdot 80}{16 \cdot 81} \\
&= \frac{80}{16} \\
&= \frac{80}{16} \cdot \left(\frac{1}{2}\right)^2 = \frac{5}{4}
\end{aligned}
$$

The last step goes back down two octaves by dividing by 2 twice. We arrive at $\frac{5}{4}$, the pure major third ratio from the fourth and fifth partials of the harmonic series.

To demonstrate how meantone temperament turns the two different whole step ratios into one ratio, we can compare the two intervals with tempering applied. First, we build the first whole step by stacking two meantone fifths and dividing by 2 to go back down an octave (for example, if starting at C, this produces a meantone D):

$$
\left(\frac{3}{2}\cdot\sqrt[4]{\frac{80}{81}}\right)^2\cdot\frac{1}{2} = \frac{9}{8}\cdot\sqrt{\frac{80}{81}} = \frac{9}{8}\cdot\frac{4\sqrt{5}}{9} = \frac{\sqrt{5}}{2}
$$

Now, we can build the other whole step, which had a ratio of $\frac{10}{9}$ under just intonation, using the newly adjusted tempered whole step. Starting at a major third, we divide by the tempered whole step (for example, at E, dividing by the ratio between C and D gives D to E):

$$
\frac{5/4}{\sqrt{5}/2} = \frac{5}{4}\cdot\frac{2}{\sqrt{5}} = \frac{10}{4\sqrt{5}} = \frac{\sqrt{5}}{2}
$$

We arrive at the same value as the other whole step. Equivalently, this second whole step ratio can be obtained by starting at D and going up two fifths and then down an octave, like the first. As shown, quarter-comma meantone temperament succeeds in removing the syntonic comma. Additionally, the early form of temperament solves the issue of two whole steps produced by just intonation, bringing each of the two intervals to their shared geometric mean, hence the name meantone. However, meantone temperament still stacks fifths and octaves as in Pythagorean tuning. Because of this, the dreaded wolf interval persists.

### 3.4 Well Temperament

It is often said that Johann Sebastian Bach wrote one of his most famous works, *The Well-Tempered Clavier*, to demonstrate the utility of equal temperament. This is not true. Instead, he demonstrated a slightly different tuning system: **well temperament**. Just as quarter-comma meantone temperament addressed the syntonic comma, well temperament addressed the Pythagorean comma. This allowed music to be played in any key for the first time, which was a huge milestone in musical tuning, especially for pianists and guitarists. The idea that any range of the instrument could be utilized opened a world of opportunity for both players and composers.

Well temperament describes a process of tempering only *some* fifths on the instrument. The two most famous systems of well temperament were developed by Andreas Werckmeister, who lowered four fifths by a quarter of the Pythagorean comma each, and Francesco Antonio Vallotti, who lowered six fifths by a sixth of the Pythagorean comma each. This tempering works in a very similar way to meantone temperament. Because each system distributed the full Pythagorean comma, there was no wolf interval, and music could be played in any key. However, because some keys contained more tempered fifths than others, each key had a slightly different set of intervals. As renowned modern composer and former Bard College music professor Kyle Gann puts it, "each key has a different color." This means that melodies within a key may sound consonant and pleasing, but any attempt to combine intervals from different keys, whose intervals don't necessarily match, may result in harsh or dissonant chords and melodies.

Before we cover equal temperament, the modern tuning standard, it is important to recognize that although musicians understand the advantages of equal temperament, not all regard the standard as an improvement. Some musicians, like Professor Gann, regard well temperament as the pinnacle of musical tuning. He argues that music written for well-tempered instruments capitalizes on the differences between keys, and so when played on different tuning systems, the composer's original intentions may be lost. Although almost every single instrument in the world is tuned using the more modern equal temperament and almost all musicians agree on its superiority, there are still purists, like Gann, who hold on to the legacy of well temperament and appreciate its beauty. In Gann's words, playing "... Bach's Well-Tempered Clavier in today's equal temperament is rather like exhibiting Rembrandt paintings with wax paper taped over them."

## 4.0 Equal Temperament

**Equal temperament** seeks to eliminate all inconsistency that well temperament leaves behind. To do this, every interval on the piano must be consistent across the entire instrument, starting with the smallest interval. Suppose the lowest note in an octave has frequency $f$ and the highest note has frequency $2f$. In order to make each of the 12 semitone steps equal in size, what should their common ratio $r$ be? Letting $f = 1$ for simplicity, we solve:

$$
1 \cdot r^{12} = 2 \quad \Rightarrow \quad r = \sqrt[12]{2}
$$

The idea behind equal temperament, that notes within an octave could be equally spaced, was not a new concept for musical theorists. Musicians and mathematicians in completely different parts of the world had independently come to this conclusion. Zhu Zaiyu, a 16th century Ming dynasty scholar from Qinyang, China, and Simon Stevin, a Flemish mathematician, had both developed methods to approximate this number in the hopes of using it for tuning. The official system, used by nearly all musicians, is known as **12-Tone Equal Temperament (12-TET)**.

**Table 1: 12-TET Interval Ratios vs. Alternative Tuning Systems**

| Interval | 12-TET | Just Int. | Pythagorean | Meantone | Well Temp. |
|---|---|---|---|---|---|
| Major 2nd | 1.1225 | 1.125 | 1.125 | 1.118 | 1.1174 |
| Major 3rd | 1.2599 | 1.25 | 1.2656 | 1.25 | 1.2528 |
| Perfect 4th | 1.3348 | 1.33 | 1.33 | 1.3375 | 1.33 |
| Perfect 5th | 1.4983 | 1.5 | 1.5 | 1.4953 | 1.4949 |
| Octave | 2 | 2 | 2 | 2 | 2 |

*Note: Ratios were converted to decimals for ease of comparison. The major 2nd for just intonation can also be $\frac{10}{9}$ (about 1.111). The values for Well Temperament correspond to Werckmeister's system.*

12-TET, and tempering in general, is counterintuitive. The progression of tuning seems to be defined by a gradual increase in the number of notes that are intentionally tuned away from their pure ratios, which would seem like the opposite of improvement. Indeed, the defining quality of 12-TET is that no interval, other than the octave, is truly in tune. This is evident from the values shown in Table 1: only the octave has a clean decimal value under 12-TET. Other tuning systems achieve simple, terminating decimals, such as 1.25 ($\frac{5}{4}$) or 1.5 ($\frac{3}{2}$), on multiple intervals. The other systems manage to produce pure ratios at a number of intervals. Just intonation has small integer ratios at each of the intervals in Table 1.

Under Werckmeister's version of well temperament, eight of the twelve fifths were in tune, yet none of the fifths are in tune now. So what must musicians get in return? Ultimate freedom. Every single semitone interval on the instrument sounds exactly the same, meaning every other interval does, too. Why is this so powerful? Just like well temperament, equal temperament distributes the Pythagorean comma across multiple notes (in this case, all of them), meaning no wolf intervals exist. Equal temperament goes further than well temperament in the unification of an instrument by standardizing the ratios for each interval in each key, meaning the keys are now indistinguishable. Intervals are consistent anywhere on the instrument and music can be freely played, transposed, and modulated into any desired key.

12-TET has become the standard of tuning for almost all Western music, including pop, rock, jazz, and classical, and musicians have begun to depend on its flexibility. On the whole, the small sacrifices that 12-TET makes on each and every note are negligible. 12-TET is used in computers, electronic music, and modern instruments. Millions of talented musicians thrive under the theoretical compromise of equal temperament. Its success does not come from correctness, but rather practicality. No other system could provide the benefits of fractionally purer ratios without sacrificing parts of the instrument or asking musicians to do extra work to stay in tune.

## 5.0 The Benefits of Equal Temperament

### 5.1 Symmetry and Systemization of Harmony

The uniformity of equal temperament allows a particularly useful system for understanding harmony to be constructed: the **Circle of Fifths**. The Circle of Fifths is a popular concept and visualization tool that connects musical keys to one another, ordering notes around the circle clockwise by fifth intervals, and therefore counterclockwise by fourth intervals. It helps musicians identify common relationships between notes across keys, chord progressions and substitutions, relative minor keys, key signatures, scale modes, and all kinds of other helpful and high-level concepts. Developing a tuning system that allows for full utilization of this concept is incredibly productive for musicians.

![A simple version of the Circle of Fifths](/circle-of-fifths.jpg)

*Figure 1: A simple version of the Circle of Fifths. Starting at any point, fifth intervals are clockwise and fourth intervals are counterclockwise. The outer circle contains major keys, and the inner circle contains their relative minor keys. II-V-I progressions are found by moving counterclockwise, for example: D-G-C. A tritone substitution for G can be identified as directly across the circle: D-flat.*

It is important to note how this tool changes under each tuning system. Under Pythagorean tuning, the Pythagorean comma ensures that the series of fifths or octaves cannot resolve to the same original pitch. Notes like C# and Db should describe the same pitch, but this is not guaranteed. This means that the Circle of Fifths under Pythagorean tuning is not really a circle at all. Rather, it is a spiral that never closes, and any attempt to organize harmonic patterns across keys is futile. The same is true for just intonation and meantone temperament. Under well and equal temperament, the tempered intervals correct for the Pythagorean comma and ensure that the circle closes. However, it is only under equal temperament that harmonic patterns are exactly the same in every key.

### 5.2 Expansion of Music Theory

Several musical forms have been developed since the advent of 12-TET, and many are made possible by the freedom it provides. For example, jazz and bebop forms that utilize chromatic movement, quick chord changes, dissonant intervals, and colorful, non-diatonic harmony are dependent on the universal ratios between all keys. Modulation under any tuning system other than equal temperament would require a musician to carefully tiptoe around wolf tones or keys with very different intervals, making the process of playing and creating music difficult.

The Circle of Fifths gives shortcuts for many important musical concepts. The inner circle is made up of relative minor keys, where each major key (outer ring) has the same notes as its corresponding minor key (inner ring). The **II-V-I chord progression**, the backbone of much jazz, can be quickly identified on the Circle of Fifths. Starting from the root, or I chord, the II and V chords are a major second and perfect fifth above the I chord, respectively. They can be found immediately clockwise from the I on the circle. For example, a II-V-I in C consists of a D chord, then a G chord, and then a C chord. Furthermore, jazz musicians may substitute the altered and dissonant dominant seventh chord a tritone (six semitones) away from the typical dominant seventh chord, which turns out to be directly across from the V chord on the Circle of Fifths. The modes of a scale, an advanced concept that is important in jazz music, especially improvisation, are easily determined from the Circle of Fifths. There are many visual aids such as these that help musicians build better pattern recognition in terms of harmony and develop an ability to understand their instrument agnostic of any particular key.

Consistency across keys allows for unrestricted transposition, or the adjustment of music to a new key, meaning an accompanist can adjust their music to fit any singer's range or other musician's comfort. The blues form, for example, known for its famous I-IV-V progression and pitch-bending slide notes, can move to any key to support any other fixed pitch instrument, such as a trumpet or saxophone. If you are at a jazz club, all of these concepts are likely in use without you even noticing! If a singer can only sing a song in a particular key, the supporting instruments will transpose their parts to match the singer's range. Your favorite song will sound exactly the same in whatever new key is selected. The requirements of the musicians don't sacrifice anyone's enjoyment of the song. This freedom allows musicians to explore new keys, better understand the use of harmony from other keys, expand their own playing, and continue to push towards new forms of harmony.

## 6.0 Conclusion

The development of musical tuning, culminating in the adoption of equal temperament, shows that mathematics, physics, and music are not separate worlds. A problem which looks purely musical can be solved with ideas from far outside it. The solution to musical tuning was engineered in a scientific manner, tailored to facilitate the growth of an art form. Each tuning system improved upon those that came before it, making a slightly different tradeoff for a slightly different goal. The system that won out was founded on a mathematical compromise, a universal ratio that was theorized and calculated by scholars in separate regions of the world. Scientists and mathematicians, guided by musicians, slowly converged towards an agreed upon standard of tuning.

Progress often depends on borrowing tools from elsewhere and finding value in different expertise. It is critical we remember that these interdisciplinary collaborations are mutually beneficial and that each contributing field matters. As technological advancement and optimization permeate every part of our daily lives, we must not lose appreciation for the original motivation of each problem that science and math help solve. In this case, it is music, a definitively human art form that allows us to express ourselves and connect with one another. Each time I sit down at the piano, I am humbled in thinking of all the incredibly different people and minds that contributed to the instrument I now get to enjoy.

## Glossary

**Chromatic / Chromaticism:** The use of notes outside the key, especially focusing on semitone intervals from the chromatic scale, which uses all 12 notes.

**Comma:** A word used to describe the error or discrepancy in certain types of musical tuning.

**Consonance:** A combination of tones that sounds stable and pleasing.

**Diatonic:** Describing notes or harmonies made up of only notes from the key in use.

**Dissonance:** A combination of tones that sounds unstable and tense, often "wanting" to pull toward consonant resolution, at least to human ears.

**Interval:** The distance between two tones or pitches, measured in frequency ratio. Frequencies $f_1$ and $f_2$ have ratio $3{:}2$ if and only if $f_1 = \frac{3}{2} f_2$.

**Key:** A system of notes centered around a main "home" pitch, called the tonic or root, and a scale pattern.

**Modal interchange:** A musical technique in which non-diatonic harmony is used without modulating away from the original key.

**Modulation:** The process of changing from one key to another within a piece.

**Ratio:** A proportional relationship between two values. $x$ and $y$ have ratio $a{:}b$ if and only if $\frac{x}{y} = \frac{a}{b}$.

**Semitone:** The smallest interval in a 12-tone musical system. On a piano, a semitone is the next immediate key, whether black or white.

**Tuning:** The act or process of adjusting an instrument to a correct pitch, frequency, or optimal performance standard. Generally, the goal is to make the instrument sound pleasing to the human ear.

**Wolf interval / tone / fifth:** The nickname given to an interval that sounds noticeably out of tune because of the Pythagorean comma.

## References

Alvira, José Rodríguez. n.d. "2,500 Years of Musical Temperaments - Pythagorean Tuning." www.teoria.com. https://www.teoria.com/en/articles/temperaments/02-pythagoras.php.

Arabesque Conservatory of Music. 2025. "What Is the Circle of Fifths? - Arabesque Conservatory of Music." August 26. https://www.arabesqueconservatory.com/blog/what-is-the-circle-of-fifths/.

Baden, Drew. 2019. "Piano and Music." www.physics.umd.edu. https://www.physics.umd.edu/hep/drew/music/.

Baez, John. 2026. "The Mathematics of Tuning Systems." ucr.edu. https://math.ucr.edu/home/baez/tuning_book/.

Berklee Online. 2023. "Circle of Fifths: The Key to Unlocking Harmonic Understanding." Berklee Online Take Note, February 18. https://online.berklee.edu/takenote/circle-of-fifths-the-key-to-unlocking-harmonic-understanding/.

Britannica. 2019. "Equal Temperament | Definition & Facts." Encyclopedia Britannica, May 30. https://www.britannica.com/art/equal-temperament.

Duffin, Dr. Ross W. n.d. "Theoretical Background – Dr. Ross W. Duffin." https://casfaculty.case.edu/ross-duffin/just-intonation-in-renaissance-theory-practice/theoretical-background/.

Encyclopedia Britannica. n.d.-a. "Comma | Music." https://www.britannica.com/art/comma-music.

Encyclopedia Britannica. n.d.-b. "Meantone Temperament | Music." https://www.britannica.com/art/meantone-temperament.

Frank. n.d. "The Harmonic Series & the Circle of Fifths." Music Interval Theory Academy. https://musicintervaltheory.academy/learn-how-to-write-music/harmonic-series-circle-of-fifths/.

Gann, Kyle. 1997. "Just Intonation Explained." www.kylegann.com. https://www.kylegann.com/tuning.html.

Gann, Kyle. 2017. "An Introduction to Historical Tunings." Kylegann.com. https://www.kylegann.com/histune.html.

Jorgensen, Owen. 1991. *Tuning: Containing the Perfection of Eighteenth-Century Temperament, the Lost Art of Nineteenth-Century Temperament, and the Science of Equal Temperament, Complete with Instructions for Aural and Electronic Tuning.* Michigan State University Press.

Liang, Li-Hong, and Lui Lam. 2026. "Inheritance: Zhu Zai-Yu and Simon Stevin." March 16. https://www.researchgate.net/publication/402165427_Inheritance_Zhu_Zai-Yu_and_Simon_Stevin.

Limits. 2024. Drexel.edu. https://www.math.drexel.edu/~dp399/textbooks/mathmusic/pythagorus.html.

Microtonal Encyclopedia. 2026. "Meantone Temperament - Microtonal Encyclopedia." Microtonal Encyclopedia, January 27. https://microtonal.miraheze.org/wiki/Meantone_temperament.

Physicsclassroom.com. 2026. "Physics Tutorial - Sound Waves - Properties of Sound Waves - Interference and Beats." https://www.physicsclassroom.com/tutorial/sound-waves/properties-of-sound-waves/interference-and-beats.

Rubinstein, Michael. 2000. "Well V.S. Equal Temperament." www.math.uwaterloo.ca. https://www.math.uwaterloo.ca/~mrubinst/tuning/tuning.html.

Saus, Wolfgang. 2013. "The Harmonic Series." Oberton. https://www.oberton.org/en/overtone-singing/harmonic-series/.

Schulter, Margo. 2024. "Pythagorean Tuning and Medieval Polyphony." Medieval.org. https://www.medieval.org/emfaq/harmony/pyth.html.

thatsmaths. 2024. "Pythagorean Tuning and the Spiral of Theodorus." ThatsMaths, April 4. https://thatsmaths.com/2024/04/04/pythagorean-tuning-and-the-spiral-of-theodorus/.

Walsh, Josh. 2020. "Using the Overtone Series." Jazz-Library. https://jazz-library.com/articles/overtone-series/.

www.physik.uzh.ch. n.d. "Temperament." https://www.physik.uzh.ch/~psaha/misc/commas/.