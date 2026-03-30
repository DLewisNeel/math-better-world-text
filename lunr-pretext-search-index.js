var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": "  "
},
{
  "id": "ch-intro",
  "level": "1",
  "url": "ch-intro.html",
  "type": "Chapter",
  "number": "1",
  "title": "Introduction: What is this for?",
  "body": " Introduction: What is this for?  The goal for this textbook is that it be different. Though many familiar topics will be explored, the person thinking along with this book will, with luck and commitment, work their way towards a different view of the world as it now exists. Ideally, the person thinking along with this book will find themselves committed to radical restructuring of the existing world order, which, in the opinion of this book s author, is monstrously wasteful of human potential, ecocidal towards human and nonhuman life, disruptive of unique and fascinating natural processes, stiflingly unfree and cramped in its practices and beliefs. Mathematics and its associated fields (statistics, data science, computer science, and so on) are often used to describe or predict the world. This is no longer enough. The point is to change the world. The hope, and the wager, is that an approach to some basic and fundamental mathematical ideas can equip and energize the reader, that is, you, for that beautiful, important, and ennobling task.    Quantitative reasoning, often called mathematics, is a millennia-spanning human project across radically different cultures aimed at describing, predicting, and changing the world.    The French thinker Jacques Ranciere wrote a fascinating book, The Ignorant Schoolmaster about the French educator Joseph Jacotot. To radically oversimplify the point: Jacotot believed that all humans are equally intelligent and that explanation and lecture could often serve the purpose of stultifying . That is, there is real cost in striving to skip past the struggle to understand by way of an explanation from a so-called authority in the subject. A powerful and challenging thought! Though this author will not now cease writing, and thus will be in some violation of Jacotot s ideas (or at least Ranciere s rendering of Jacotot s ideas). Still:    The learner must do the learning.      The only teacher is the learner.      The learner-who-is-also-the-teacher will often benefit by learning with other learners.      Mathematical thinking is a powerful supplement to human intuition.      Wherever possible, mathematical ideas should be grounded in human intuition.    "
},
{
  "id": "axiom-recognition-with-math",
  "level": "2",
  "url": "ch-intro.html#axiom-recognition-with-math",
  "type": "Axiom",
  "number": "1.0.1",
  "title": "",
  "body": "  Quantitative reasoning, often called mathematics, is a millennia-spanning human project across radically different cultures aimed at describing, predicting, and changing the world.   "
},
{
  "id": "axiom-learning",
  "level": "2",
  "url": "ch-intro.html#axiom-learning",
  "type": "Axiom",
  "number": "1.0.2",
  "title": "",
  "body": "  The learner must do the learning.   "
},
{
  "id": "axiom-teacher",
  "level": "2",
  "url": "ch-intro.html#axiom-teacher",
  "type": "Axiom",
  "number": "1.0.3",
  "title": "",
  "body": "  The only teacher is the learner.   "
},
{
  "id": "axiom-teacher-other-learners",
  "level": "2",
  "url": "ch-intro.html#axiom-teacher-other-learners",
  "type": "Axiom",
  "number": "1.0.4",
  "title": "",
  "body": "  The learner-who-is-also-the-teacher will often benefit by learning with other learners.   "
},
{
  "id": "axiom-intuition-supplement",
  "level": "2",
  "url": "ch-intro.html#axiom-intuition-supplement",
  "type": "Axiom",
  "number": "1.0.5",
  "title": "",
  "body": "  Mathematical thinking is a powerful supplement to human intuition.   "
},
{
  "id": "axiom-intuitive-math",
  "level": "2",
  "url": "ch-intro.html#axiom-intuitive-math",
  "type": "Axiom",
  "number": "1.0.6",
  "title": "",
  "body": "  Wherever possible, mathematical ideas should be grounded in human intuition.   "
},
{
  "id": "ch-preliminaries",
  "level": "1",
  "url": "ch-preliminaries.html",
  "type": "Chapter",
  "number": "2",
  "title": "Some Preliminary Concepts",
  "body": " Some Preliminary Concepts  A few general mathematical ideas might help us down the line.   A function is a mathematical rule which receives an input (often a number or list of numbers) and returns an output (often a number) in a consistent way. That is, for each particular legitimate input the function will produce the same output.   The notation for functions is often what can cause a bit of confusion for the new mathematical thinker. It is often, when possible, written as a formula, but with notation that mixes some meaning with the way mathematical notation usually works. Specifically, one often sees a function defined like so: Please try to suppress any negative emotions associated with such an expression. The problem is (and we who have become used to the notation sometimes forget this) that by the time someone sees this notation, they have generally been told that when one sees a character next to an open parenthesis, ( , that this should be understood as implying multiplication. Yet this is absolutely not what is going on in this mathematical expression. Instead, we are to understand (somehow) that is a function, and the input for that function is to be understood as .  More specifically, this expression: is attempting to communicate the following information about this function. This function, when passed some numerical value, will first multiply that value by five, and then will take that result and add three to it. This number will be passed back to whoever input that original numerical value. Another way to say this is that is really just a way to allow us to fill in the blanks . We might also write this function like so: This sort of filling-in-the-blanks becomes cumbersome for more complex rules, though, so we use instead. Another way we could, even more clumsily, write it would be: Before we move on, perhaps it would be good to be specific:      Mainly, when working with a function, try to remember that it is just a way of telling you how to fill in the blanks.  "
},
{
  "id": "ch-preliminaries-2",
  "level": "2",
  "url": "ch-preliminaries.html#ch-preliminaries-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "function "
},
{
  "id": "sec-proportion",
  "level": "1",
  "url": "sec-proportion.html",
  "type": "Section",
  "number": "3.1",
  "title": "Proportion",
  "body": " Proportion  We begin with a very simple sort of idea, one that you have probably seen before. It is the idea of proportion or fraction. In what we might optimistically interpret as a hopeful sign, this concept is often introduced using the idea of fair division of resources. If there are four bottles of water and four thirsty people, then we might easily decide that each thirsty person should get one bottle of water. That is, we divide the four bottles four ways, which allows one bottle in each group. We indicate this by or . If we have eight bottles of water and four thirsty people, then: and we conclude that we can give each person two bottles of water.  Note that this rests on an assumption that each person has equal need for water. This assumption is extremely time- and situation-dependent. If one of the people has just been rescued from the desert or one of the people is a child, we may need to adjust our use of mathematics. This may seem very obvious, yet many of our analyses of real-life situations will show how often this assumption is ignored or abused, usually when it favors the rich and\/or powerful.  This idea is easily extended beyond whole numbers into fractions, though it is possible you have not thought about this aspect of fractions for some time. (Much of this text will be seeking to render visible the assumptions and initial intuitive notions that may have been introduced to you so long ago that you have forgotten why they are intuitive.) But if we have six cookies and 12 children (all of whom can safely eat all the ingredients in the cookies) we can, once more, use division to determine how many cookies each child may have. It should be evident that there aren't enough cookies even for each child to have a whole one to themselves. This tells us that each child can have 0.5 of a cookie, which we tend to call half a cookie, or a cookie. You probably understand the concept of half . But what if two of the children suddenly announce that they do not like this sort of cookie and would prefer not to have any. Now we have ten children and six cookies, which yields the situation: This tells us that each child gets 0.6 of a cookie. What does this mean? We know it is less than a cookie and more than half a cookie. But how do we say anything more carefully and more explicit than this?  If you found yourself saying, That means 60% of a cookie, then congratulations. You just introduced us to the topic of the next section.  Before we move on, we can recognize here the first instance of an important pattern. Many mathematical learners find themselves impatient with memorization and formulas. This is quite understandable, especially when these have been used in place of building intuition about why something works, why something does what we claim that it does. This reflects our commitment to . In this case, the pattern to notice is that the number in the numerator (the top of the fraction) represents the number of objects we are intending to share, while the denominator is the number of people we are intending to share the objects amongst. We will, many times, find ourselves creating a template like this forming a simple fraction which will, nevertheless, provide us with powerful tools for supplementing our human intuition.  In fact, we have a technical name for the description of a process that allows us to compute or understand some situation: algorithm . This name is one of many that derive from Arabic or Islamic sources, a creative and vibrant piece of mathematical history that was ignored or de-emphasized by so-called Western historians and mathematicians for far too long. You can find out more in Berggren's Episodes in the Mathematics of Medieval Islam . The word algorithm itself comes from a somewhat clumsy importation of the name of the Islamic mathematician Al-Khwarizmi, about whom you can read here , from the venerable St Andrews site on the history of math.   Suppose we have objects to distribute to recipients.    Divide each of the objects into equal pieces.    For each of the original objects, give one of the equal pieces to each recipient.    Each recipient has, thus, received pieces each of which is the size of the original objects. Each recipient thus has received of an object.         A certain library contains 1,200,000 books. Xerxes and Yelena want to each have equal responsibility for keeping the book stacks maintained. How many books should each librarian be responsible for?    Ian, Ellen, and Pat run a weekly lawn maintenance service and currently have 99 clients, each with two lawns, front and back. If they are equally dividing the work and each do their mowing and related activities alone, then how many lawns do each of them work on each week? How many lawn maintenance sessions do they each do in a year?    Ian, Ellen, and Pat are doing quite well with their lawn care business, they are gaining clients. In fact, the number of clients has increased so that their total number of lawns is 270. If they would each like to have responsibility for only 45 lawns per week and are willing to hire new workers each also responsible for 45 lawns per week, how many new workers should they hire?    Suppose we are providing bread to two people. We have five loaves of equal size. How much bread should each person receive? What if we had the additional information that one person weighed 90kg and one person weighed 50kg? How might we adjust our idea of fair distribution of the bread based on this information?    "
},
{
  "id": "sec-proportion-7",
  "level": "2",
  "url": "sec-proportion.html#sec-proportion-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "algorithm "
},
{
  "id": "exercises-proportions-1",
  "level": "2",
  "url": "sec-proportion.html#exercises-proportions-1",
  "type": "Exercise",
  "number": "3.1.1",
  "title": "",
  "body": " A certain library contains 1,200,000 books. Xerxes and Yelena want to each have equal responsibility for keeping the book stacks maintained. How many books should each librarian be responsible for?  "
},
{
  "id": "exercises-proportions-2",
  "level": "2",
  "url": "sec-proportion.html#exercises-proportions-2",
  "type": "Exercise",
  "number": "3.1.2",
  "title": "",
  "body": " Ian, Ellen, and Pat run a weekly lawn maintenance service and currently have 99 clients, each with two lawns, front and back. If they are equally dividing the work and each do their mowing and related activities alone, then how many lawns do each of them work on each week? How many lawn maintenance sessions do they each do in a year?  "
},
{
  "id": "exercises-proportions-3",
  "level": "2",
  "url": "sec-proportion.html#exercises-proportions-3",
  "type": "Exercise",
  "number": "3.1.3",
  "title": "",
  "body": " Ian, Ellen, and Pat are doing quite well with their lawn care business, they are gaining clients. In fact, the number of clients has increased so that their total number of lawns is 270. If they would each like to have responsibility for only 45 lawns per week and are willing to hire new workers each also responsible for 45 lawns per week, how many new workers should they hire?  "
},
{
  "id": "exercises-proportions-4",
  "level": "2",
  "url": "sec-proportion.html#exercises-proportions-4",
  "type": "Exercise",
  "number": "3.1.4",
  "title": "",
  "body": " Suppose we are providing bread to two people. We have five loaves of equal size. How much bread should each person receive? What if we had the additional information that one person weighed 90kg and one person weighed 50kg? How might we adjust our idea of fair distribution of the bread based on this information?  "
},
{
  "id": "sec-percent",
  "level": "1",
  "url": "sec-percent.html",
  "type": "Section",
  "number": "3.2",
  "title": "Percent",
  "body": " Percent   Once we have the idea of a fraction, there is a benefit to introducing a sort of general format for a fraction. This is what a percent is. It is even right there in the name, percent , from Latin. The English language is filled with all sorts of fragments from other languages. Think of how you have heard per used. 60 miles per hour. 45,000 dollars per year. 2000 calories per day. One dollar per taco. In each case, we are being informed of a certain amount of things for each of another object. So what does cent stand for then? If you think of the word century, which is 100 years, maybe you will realize it stands for 100. So if we say 60 percent we are really saying, 60 for each 100 . So if we say, 60 percent of those children over there would like to eat some candy, what we are actually expressing is that if there were 100 children like those children over there, then 60 of them would like to eat some candy.   Do you see how this is a sort of standardized form of a fraction? We could say or a quarter, but if we want a percent? We would say 25 percent. Note also that we have a familiar notation for percent, which looks like this: %. So we could also just write: 25%.    A Useful General Fact about Percents and Proportions  None of this would probably be worth learning, if not for what follows. Let us think about the situation with 12 children and six cookies. What if one of those children goes home and realizes that they would like to share their portion of a cookie, which we can recall was half a cookie, with their two other siblings. But then how much cookie does each sibling receive, if we assume that all three of them get the same amount? We are now dividing half the cookie into three equal pieces. If we think from the start of the process we can see: Note that this means we could say that each child gets approximately 16.7% of a cookie. Or one-sixth of a cookie. Perhaps you recall that the process above can also be accomplished by multiplication: We can think of this as first dividing the six cookies into 12 pieces, then dividing one of those smaller pieces into three equal pieces. This process is carried out by successive applications of taking some percentage.  But let us emphasize this point: We may learn what percent of a cookie we are left with if we start with 50% of a cookie and then take 33% of it by multiplying the two decimal forms of these percents: Note that we should always be careful when moving from fractions to decimal approximations of numbers or percentages. (This is a nice example of how moving between modes of implementation can sometimes mislead us.)     Zendaya has 30 cookies to give away. There are 10 children who are interested in eating cookies. If Zendaya wants to distribute the cookies equally, how much cookie does each child get? (Alternatively, what percent of a cookie does each child get? Why would using percent be somewhat strange here (though not wrong)?)    Yavin has 10 cookies to give away. There are 30 children who are interested in eating cookies. If Yavin wants to distribute the cookies equally, how much cookie does each child get?    Xerxes has 20 cookies to give away. There are 10 children who are interested in eating cookies. Xerxes distributes the cookies equally. Then Wendy, one of the children takes her amount of cookie home and shares the cookie substance equally among herself and her three younger siblings. Vera, the youngest sibling of Wendy, wants to share her amount of cookie with her pet turtle (who can safely eat the cookie ingredients). How much cookie does the turtle get to eat?        "
},
{
  "id": "exercises-percent-1",
  "level": "2",
  "url": "sec-percent.html#exercises-percent-1",
  "type": "Exercise",
  "number": "3.2.2.1",
  "title": "",
  "body": " Zendaya has 30 cookies to give away. There are 10 children who are interested in eating cookies. If Zendaya wants to distribute the cookies equally, how much cookie does each child get? (Alternatively, what percent of a cookie does each child get? Why would using percent be somewhat strange here (though not wrong)?)  "
},
{
  "id": "exercises-percent-2",
  "level": "2",
  "url": "sec-percent.html#exercises-percent-2",
  "type": "Exercise",
  "number": "3.2.2.2",
  "title": "",
  "body": " Yavin has 10 cookies to give away. There are 30 children who are interested in eating cookies. If Yavin wants to distribute the cookies equally, how much cookie does each child get?  "
},
{
  "id": "exercises-percent-3",
  "level": "2",
  "url": "sec-percent.html#exercises-percent-3",
  "type": "Exercise",
  "number": "3.2.2.3",
  "title": "",
  "body": " Xerxes has 20 cookies to give away. There are 10 children who are interested in eating cookies. Xerxes distributes the cookies equally. Then Wendy, one of the children takes her amount of cookie home and shares the cookie substance equally among herself and her three younger siblings. Vera, the youngest sibling of Wendy, wants to share her amount of cookie with her pet turtle (who can safely eat the cookie ingredients). How much cookie does the turtle get to eat?  "
},
{
  "id": "exercises-percent-4",
  "level": "2",
  "url": "sec-percent.html#exercises-percent-4",
  "type": "Exercise",
  "number": "3.2.2.4",
  "title": "",
  "body": "   "
},
{
  "id": "sec-hamilton-jefferson",
  "level": "1",
  "url": "sec-hamilton-jefferson.html",
  "type": "Section",
  "number": "4.1",
  "title": "The Hamilton and Jefferson Methods of Apportionment",
  "body": " The Hamilton and Jefferson Methods of Apportionment   Two early methods are labeled by names that will be familiar to you if you have brought into yourself historical knowledge of the forming of the United States of America. Let us begin with the Hamilton Method of Apportionment .    The Hamilton Method  The challenge for the so-called Founding Fathers was that in most situations where the population of states was different from each other, and with most numbers of representatives in the legislative body, there would be the need to determine how to round off answers. Hamilton suggested the following approach:   Find the number of people each representative should represent, if only the division could be accomplished perfectly. We call this the divisor . How should it be computed? Take the full population and divide it by the number of representatives in the legislature. So,     Now take each state s population and divide it by the divisor, keeping only the whole number part which we call the initial quota . Note that each state must be given at least one representative, even if the number computed above is smaller than 1.    If the sum of these initial quotas is equal to the size of the legislature, then we have determined the proper representation for each state. If it is fewer representatives than the total (this is the most common occurrence) then you look at the decimal portion from each initial quota and award another representative to the state with largest decimal part. Continue awarding additional representatives to the next largest decimal part until the total number of representatives is equal to the size of the legislature. This is the final quota for each state.      It is often important to think about what limitations there might be on how an algorithm might function. In this case, the insistence (which seems relatively innocent) that every state receive at least one representative could potentially cause a breakdown. Consider a seven-state country with one state with 30,000 people and the other six states all the same size of 500 people. If we had a 30-representative legislature, then the algorithm above would give 27 representatives to the large state and one representative each to the other six states, for a total of 33 representatives. But this is too many for the legislature! This requires a sort of addendum to the process, of the sort we generally like to avoid in algorithms like this. We could just say, well, the large state only gets 24 and that fixes the problem, but might this also happen with two large states and 12 small states? Then where do the spare representatives come from? And if the two large states aren't quite the same size? You can see how quickly things become complicated. Consideration of these edge or extreme cases is important in any exploration of the mathematical behavior of such systems.     The Jefferson Method  The enslaver Thomas Jefferson, who systematically sexually assaulted some of the people he enslaved, objected to the Hamilton Method. This was perhaps partially based on the fact that the apportionment that it produced violated a specific numerical insistence in the Constitution, that no representative should represent more than 30,000 people. We shall see he may also have had some ulterior motives for a different method of apportionment. He suggested the following approach:   Compute the divisor and then the initial quota as in the Hamilton Method. We call this divisor the initial divisor . If the sum of the initial quotas is equal to the required number of representatives, then you are done.    If there are too few representatives, we will try a smaller divisor. A smaller divisor has the potential to increase one or more of the states quotas. (Once again you keep only the whole number portion.) If the sum of the resulting quotas is equal to the required number of representatives, then the process is concluded.    If there are too many representatives, we will try a larger divisor. A larger divisor has the potential to decrease one or more of the states quotas. If the sum of the resulting quotas is equal to the required number of representatives then the process is concluded.    The process may need to iterate a few times to conclude. Keeping a list of attempted divisors and whether they resulted in too many or too few representatives will help to avoid extra work. (Why?)      You will notice that the Jefferson Method, compared to the Hamilton Method, has a more open-ended process. You might have heard the sort of process required in the latter phase as guess-and-check . We have tried to include enough rationale and intuitive description so that we might at least hope it to be, for you, educated-guess-and-check . If you look at your list of attempted divisors, what you should see is a sequence of numbers that is progressively working its way in towards the final divisor that worked, often from both above and below. Note also that this final divisor isn't unique. If you and a friend work through the process and check your answer at the end, you should both find the same final quota for each state, but your final divisor might be different (though probably not all that different).   SHOW DIFFERENT OUTCOMES FOR LARGER VS SMALLER STATES. DISCUSS JEFF METHOD.   You can read a shortened description of these methods at the US government website, Methods of Apportionment or this archived copy of the previous link . It may be a useful exercise for you to read through the descriptions there and the descriptions above and make sure you understand how they are describing the same process.             "
},
{
  "id": "subsec-hamilton-2",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#subsec-hamilton-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "divisor initial quota final quota "
},
{
  "id": "subsec-hamilton-3",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#subsec-hamilton-3",
  "type": "Example",
  "number": "4.1.1",
  "title": "",
  "body": " It is often important to think about what limitations there might be on how an algorithm might function. In this case, the insistence (which seems relatively innocent) that every state receive at least one representative could potentially cause a breakdown. Consider a seven-state country with one state with 30,000 people and the other six states all the same size of 500 people. If we had a 30-representative legislature, then the algorithm above would give 27 representatives to the large state and one representative each to the other six states, for a total of 33 representatives. But this is too many for the legislature! This requires a sort of addendum to the process, of the sort we generally like to avoid in algorithms like this. We could just say, well, the large state only gets 24 and that fixes the problem, but might this also happen with two large states and 12 small states? Then where do the spare representatives come from? And if the two large states aren't quite the same size? You can see how quickly things become complicated. Consideration of these edge or extreme cases is important in any exploration of the mathematical behavior of such systems.  "
},
{
  "id": "subsec-jefferson-2",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#subsec-jefferson-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "initial divisor "
},
{
  "id": "subsec-jefferson-4-1",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#subsec-jefferson-4-1",
  "type": "Example",
  "number": "4.1.2",
  "title": "",
  "body": "SHOW DIFFERENT OUTCOMES FOR LARGER VS SMALLER STATES. DISCUSS JEFF METHOD. "
},
{
  "id": "exercises-hamilton-jefferson-1",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#exercises-hamilton-jefferson-1",
  "type": "Exercise",
  "number": "4.1.3.1",
  "title": "",
  "body": " "
},
{
  "id": "exercises-hamilton-jefferson-2",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#exercises-hamilton-jefferson-2",
  "type": "Exercise",
  "number": "4.1.3.2",
  "title": "",
  "body": " "
},
{
  "id": "exercises-hamilton-jefferson-3",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#exercises-hamilton-jefferson-3",
  "type": "Exercise",
  "number": "4.1.3.3",
  "title": "",
  "body": " "
},
{
  "id": "exercises-hamilton-jefferson-4",
  "level": "2",
  "url": "sec-hamilton-jefferson.html#exercises-hamilton-jefferson-4",
  "type": "Exercise",
  "number": "4.1.3.4",
  "title": "",
  "body": " "
},
{
  "id": "sec-representation-paradoxes",
  "level": "1",
  "url": "sec-representation-paradoxes.html",
  "type": "Section",
  "number": "4.2",
  "title": "Paradoxes",
  "body": " Paradoxes   We will explore two more methods of apportionment. But why? Are not two methods already one more than we need? This is another occasion where we can learn from unexpected behaviors of complex systems. What if we designed a system, using our intuition, to accomplish a task, but then we find that in practice, despite our care in designing the system, we find unexpected possible outcomes, possibly even outcomes that offend our intuition about how the system behaves? This sort of behavior is sometimes called a paradox . Though the use of this term in cases like this is slightly at odds with its technical and historical meaning in logic and philosophy, we will retain it to mean, for us, behaviors that our system exhibit but which offend our sense of how the system ought, based on our intended design, to behave . It may sometimes be the case that a behavior that offends our idea of how the system should behave only becomes visible when it happens. That is, sometimes it takes something going wrong in a certain way for it even to occur to us that it would be possible for it to go wrong in that way.  We will consider three examples from US history, The Alabama Paradox, the Population Paradox, and the New State Paradox.    The Alabama Paradox  This paradox was identified for the Hamilton Method in 1880 by the CW Seaton of the US Census. (You can read details here .) What he found, that disturbed him, was that for a possible legislature size of 299 Alabama was apportioned eight representatives, but if, instead, the legislature were created with 300 total representatives then Alabama would have only seven representatives. The offense to our ideas of fairness, as you can probably see, is that a state should not have its representation diminished by the overall increase of representation.  We can see this in a smaller example below.   A Small Instance of the Alabama Paradox   The Resident Council for Sunset Years Retirement Community is made up of representatives from each of its four wings. North Wing has 55 residents, East Wing has 54 residents, South Wing has 31 residents, and West Wing has 30 residents. The Council historically had seven representatives apportioned using the Hamilton Method, which gives two representatives each to North, East, and South Wings. West Wing has a single representative. (You should be able to verify this apportionment.)  The clerical tasks associated with being on the Council have grown, though, and so the decision was made to increase the size to eight total representatives. Find the Hamilton Method's apportionment with eight representatives and explain which wing of the Sunset Years has fallen victim to the Alabama Paradox.    The apportionment with eight representatives gives three each to North Wing and East Wing, and one each to South Wing and West Wing. South Wing lost a representative, even though the total number of representatives increased by one.    In the new apportionment, with a council size of eight and total population of 170, the divisor is 21.25. This gives the decimal quotas as:      Wing  Population  Initial Quota  Initial Apportionment  Final Apportionment    North  55  2.5882  2  3    East  54  2.5412  2  3    South  31  1.4588  1  1    West  30  1.4118  1  1      When we compare with the apportionment with seven council-members, which gives a divisor of 24.28571429, we can see what happened:    Wing  Population  Initial Quota  Initial Apportionment  Final Apportionment    North  55  2.2647  2  2    East  54  2.2235  2  2    South  31  1.2765  1  2    West  30  1.2353  1  1        You can see that the Hamilton Method's attention to rewarding the subdivisions with the highest fractional parts with the leftover representatives has, in this case, switched where that highest fractional part occurs with the change in divisor caused by the change in number of representatives.  If only this were the only sort of paradox that these methods can produce.    The Population Paradox  USE ACTUAL HISTORICAL OCCURRENCE.    The New State Paradox  USE ACTUAL HISTORICAL OCCURRENCE.   "
},
{
  "id": "sec-representation-paradoxes-2-1",
  "level": "2",
  "url": "sec-representation-paradoxes.html#sec-representation-paradoxes-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "paradox "
},
{
  "id": "subsec-alabama-paradox-4",
  "level": "2",
  "url": "sec-representation-paradoxes.html#subsec-alabama-paradox-4",
  "type": "Example",
  "number": "4.2.1",
  "title": "A Small Instance of the Alabama Paradox.",
  "body": " A Small Instance of the Alabama Paradox   The Resident Council for Sunset Years Retirement Community is made up of representatives from each of its four wings. North Wing has 55 residents, East Wing has 54 residents, South Wing has 31 residents, and West Wing has 30 residents. The Council historically had seven representatives apportioned using the Hamilton Method, which gives two representatives each to North, East, and South Wings. West Wing has a single representative. (You should be able to verify this apportionment.)  The clerical tasks associated with being on the Council have grown, though, and so the decision was made to increase the size to eight total representatives. Find the Hamilton Method's apportionment with eight representatives and explain which wing of the Sunset Years has fallen victim to the Alabama Paradox.    The apportionment with eight representatives gives three each to North Wing and East Wing, and one each to South Wing and West Wing. South Wing lost a representative, even though the total number of representatives increased by one.    In the new apportionment, with a council size of eight and total population of 170, the divisor is 21.25. This gives the decimal quotas as:      Wing  Population  Initial Quota  Initial Apportionment  Final Apportionment    North  55  2.5882  2  3    East  54  2.5412  2  3    South  31  1.4588  1  1    West  30  1.4118  1  1      When we compare with the apportionment with seven council-members, which gives a divisor of 24.28571429, we can see what happened:    Wing  Population  Initial Quota  Initial Apportionment  Final Apportionment    North  55  2.2647  2  2    East  54  2.2235  2  2    South  31  1.2765  1  2    West  30  1.2353  1  1       "
},
{
  "id": "sec-webster-huntington",
  "level": "1",
  "url": "sec-webster-huntington.html",
  "type": "Section",
  "number": "4.3",
  "title": "The Webster and Huntington-Hill Methods of Apportionment",
  "body": " The Webster and Huntington-Hill Methods of Apportionment   We may proceed through the remaining methods of apportionment more quickly. The fundamental concepts in place above are only slightly altered in the following approaches. With both Hamilton and Jefferson methods, the driving idea was finding the divisor, then finding a way to apportion the remaining representatives after whole numbers have been given. For the remaining two methods, the Webster Method and the Huntington-Hill Method, the second of which is still (as of 2025) being used by the USA, the approach involves adjustment of the divisor, similar to the Jefferson Method, combined with a system of rounding to whole numbers. In both Hamilton and Jefferson methods, recall that we round down (or truncate ) the result of dividing the population by the divisor. For the Webster Method, we simply round to the nearest whole number in the usual way: by rounding down if the fractional portion is less than 0.5 and rounding up if the fractional portion is larger than 0.5. (In the unlikely event that the fractional portion is exactly 0.5, the usual rule is to round up.) For Huntington-Hill Method, the boundary for rounding up is made more generous. We will explore this in detail in examples.    The Webster Method  The Webster Method of Apportionment works in the following way:   Compute the divisor as in the Hamilton Method and the Jefferson Method, by finding the total population and dividing by the number of representatives. As in the Jefferson Method, this is the initial divisor. Compute the initial quota for each state by dividing each state s population by the initial divisor and rounding to the nearest whole number. (Note that this is different than Hamilton and Jefferson, which, at this stage, ignore the decimal parts.) If the sum of the initial quotas for each state is equal to the required number of representatives, then the process is concluded.    If there are too few representatives, we will try a smaller divisor. A smaller divisor has the potential to increase one or more of the states quotas. The quotas are now computed by dividing each state s population by the current divisor and then rounding to the nearest whole number. If the sum of the resulting quotas is equal to the required number of representatives, then the process is concluded.    If there are too many representatives, we will try a larger divisor. A larger divisor has the potential to decrease one or more of the states quotas. The quotas are now computed by dividing each state s population by the current divisor and then rounding to the nearest whole number. If the sum of the resulting quotas is equal to the required number of representatives then the process is concluded.    The process may need to iterate a few times to conclude. Keeping a list of attempted divisors and whether they resulted in too many or too few representatives will help to avoid extra work.     The Webster Method might, thus, be thought of as an evolution of the Jefferson Method where, instead of always rounding down to the nearest whole number, the rounding is done using its usual method.  The question is whether this might sometimes cause a violation of some idea of fairness. MORE ABOUT QUOTA PROBLEMS HERE. (INTRODUCE ABOVE.)    The Huntington-Hill Method  The Huntington-Hill Method of Apportionment works in the following way:             "
},
{
  "id": "sec-webster-huntington-2-1",
  "level": "2",
  "url": "sec-webster-huntington.html#sec-webster-huntington-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "truncate "
},
{
  "id": "exercises-webster-huntington-1",
  "level": "2",
  "url": "sec-webster-huntington.html#exercises-webster-huntington-1",
  "type": "Exercise",
  "number": "4.3.3.1",
  "title": "",
  "body": " "
},
{
  "id": "exercises-webster-huntington-2",
  "level": "2",
  "url": "sec-webster-huntington.html#exercises-webster-huntington-2",
  "type": "Exercise",
  "number": "4.3.3.2",
  "title": "",
  "body": " "
},
{
  "id": "exercises-webster-huntington-3",
  "level": "2",
  "url": "sec-webster-huntington.html#exercises-webster-huntington-3",
  "type": "Exercise",
  "number": "4.3.3.3",
  "title": "",
  "body": " "
},
{
  "id": "exercises-webster-huntington-4",
  "level": "2",
  "url": "sec-webster-huntington.html#exercises-webster-huntington-4",
  "type": "Exercise",
  "number": "4.3.3.4",
  "title": "",
  "body": " "
},
{
  "id": "formalizing-weighted",
  "level": "1",
  "url": "formalizing-weighted.html",
  "type": "Section",
  "number": "5.1",
  "title": "A Motivating Example and Formalizing Weighted Voting",
  "body": " A Motivating Example and Formalizing Weighted Voting   Intuition Misleading Us?  Suppose there were three states in the nation with populations such that, in the 100-member House of Representatives, one state, Alsaka, had 49 representatives, one state, Bartleby, had 47 representatives, and a third state, Cropland, had four representatives. Let us further assume that these numbers of representatives are proportional to population. (For example, this would be exactly true if the populations were 49,000, 47,000, and 4000, respectively.) So according to the intuition we have been basing our work on up until now, this system has been constructed in a way that is fair. It has explicitly and exactly matched the proportion of numbers of representatives to the proportion of the number of people in the population for each state. The state that has 49% of the population has 49% of the representatives, the state that has 47% of the population has 47% of the representatives, and the state that has 4% of the population has 4% of the representatives. (If you look back at examples and exercises from you will notice that in practice it will almost never happen that these proportions match so exactly. We have, in a sense, imagined what seems to be a rather ideal situation for fairness in the proportional representation of these states in this legislative body.) Our intuition has told us and our justification for all the work in is based on the idea that this should preserve those proportions, as well, in terms of decision-making power. That is, if you have 49% of the representatives, you should have roughly 49% of the decision-making power, similarly 47% of the representatives should give you 47% of the decision-making power, and 4% of the representatives should give you 4% of the decision-making power.  Before we proceed further, if you were to guess how powerful each state was in the legislature, what would you say? Does it match the percentages described above? Or is the state with 49,000 people twice as powerful as the state with 4000 people? Five times as powerful? (Note: you should not feel bad if you have only a vague sense of this. Power is a concept that we have not carefully defined. Indeed, that is the point of this section, to develop a coherent approach to thinking mathematically about how power might be quantified in such situations.)  So let us suppose that these states have quite distinct populations and, further, let us suppose that each state delegation is disciplined and loyal and always votes together as a group. (If you think this changes your idea of the power of each state, that seems reasonable to me. Interesting how quickly assumptions and constraints change our ideas about how a system works, no?)  How do things play out? Well let us think it through: Suppose the proposed measure that this legislative body is deliberating upon is whether to locate a (necessary?) toxic waste dump in Cropland. We might expect this to be approved by the 49 representatives from Alsaka and the 47 from Bartleby, which would allow the measure to pass by majority vote. (Note that there is another assumption here, one we might do well to (re)consider later, namely that simple majority, which in this case would be 51 out of 100, is all that is needed to pass a measure.) Obviously 96 votes will suffice to pass the measure. That is to say: if both Alsaka and Bartleby favor a measure, then that measure will be approved by the legislative body.  But suppose, instead, that a measure were introduced to place the waste dump in Alsaka? Why, then we might expect that Bartleby and Cropland could agree to vote in favor of this measure, which would thus pass by a 51 to 49 count. A measure passed by 51 to 49 is just as binding as a measure passed by 96 to 4. This fact turns out to have a rather interesting consequence. In fact, we can now notice the following key fact: If two of the three states are in favor of a measure, then the measure will pass. This may be quite surprising, even disturbing. Especially since it shows that our intuition about the scaling of representatives to population might completely fail to scale the decision-making power in the way we had hoped. Alsaka has the same amount of power in this system as Cropland does, despite the fact that its population is over 12 times bigger. A citizen of Alsaka has less than the amount of power as a citizen of Cropland. It is not unreasonable to think that over time this sort of distortion away from equal representation might have rather significant effects upon the views citizens might have of the legitimacy of the political system.  Note that we have different ways we might think of the power in this system and how it is distributed. Based on previous ways we have been thinking about such things, we might choose to think of there being 100% of power that must be distributed. Then in this case we would say that each state has roughly 33.3% of the power. We could similarly declare that all the power adds to 1 and say that each state has power measured at 0.333.   There is nothing preventing us from declaring there to be any amount of power which must be distributed. We might set up our analysis such that 45 power units are available to be distributed in the system. Then our analysis would conclude in this case that each state has 15 power units. But can you see how this is really just introducing a rather arbitrary additional number into the process? Is this not rather less illuminating to say that Cropland has 15 of the 45 power units? It is easier just to say it has 33.3% of the power or 0.333 of the power.    Before we move on to a more systematic approach to computing power within a system like this, let us first notice how sensitive such a system might be to changes in the conditions of the population.   Suppose a decade passes, and during that time 1500 people move from State Bartleby to Alsaka and 500 from Cropland to Alsaka (but all other births and deaths cancel out so the only changes are these relocations). Now what?   In a rather beautiful demonstration of the fact that math and quantitative reasoning are creative processes, there are two main approaches to computing the power available to each state in a system like this. The numbers they produce are sometimes the same but often are not. Each conceives of what matters in a different way, which we will summarize as the power in saying no and the power in saying yes.  One final task before we begin: the terminology and assumptions we will use throughout the following analysis. To achieve a sort of generality of application, we will abstract slightly from the descriptions above. Rather than states we will think of players in a weighted voting system . Each player will have a weight , and the system itself will have a quota , which is the required total weight of players required to pass a measure.  To make this clear, in , there are three players, Alsaka with weight 49, Bartleby with weight 47, and Cropland with weight 4. The quota in that example is 51. We always require that the quota exceed half the total weight of the system. (Why must we insist on this? How would the system potentially break down if we failed to require this?) Our notation for such a system will be: We will always write the weights in descending order after the colon. More generally if we have players, with weights (in descending order) and quota , we will denote this weighted voting system as:   "
},
{
  "id": "ex-weighted-intuition",
  "level": "2",
  "url": "formalizing-weighted.html#ex-weighted-intuition",
  "type": "Example",
  "number": "5.1.1",
  "title": "Intuition Misleading Us?",
  "body": " Intuition Misleading Us?  Suppose there were three states in the nation with populations such that, in the 100-member House of Representatives, one state, Alsaka, had 49 representatives, one state, Bartleby, had 47 representatives, and a third state, Cropland, had four representatives. Let us further assume that these numbers of representatives are proportional to population. (For example, this would be exactly true if the populations were 49,000, 47,000, and 4000, respectively.) So according to the intuition we have been basing our work on up until now, this system has been constructed in a way that is fair. It has explicitly and exactly matched the proportion of numbers of representatives to the proportion of the number of people in the population for each state. The state that has 49% of the population has 49% of the representatives, the state that has 47% of the population has 47% of the representatives, and the state that has 4% of the population has 4% of the representatives. (If you look back at examples and exercises from you will notice that in practice it will almost never happen that these proportions match so exactly. We have, in a sense, imagined what seems to be a rather ideal situation for fairness in the proportional representation of these states in this legislative body.) Our intuition has told us and our justification for all the work in is based on the idea that this should preserve those proportions, as well, in terms of decision-making power. That is, if you have 49% of the representatives, you should have roughly 49% of the decision-making power, similarly 47% of the representatives should give you 47% of the decision-making power, and 4% of the representatives should give you 4% of the decision-making power.  Before we proceed further, if you were to guess how powerful each state was in the legislature, what would you say? Does it match the percentages described above? Or is the state with 49,000 people twice as powerful as the state with 4000 people? Five times as powerful? (Note: you should not feel bad if you have only a vague sense of this. Power is a concept that we have not carefully defined. Indeed, that is the point of this section, to develop a coherent approach to thinking mathematically about how power might be quantified in such situations.)  So let us suppose that these states have quite distinct populations and, further, let us suppose that each state delegation is disciplined and loyal and always votes together as a group. (If you think this changes your idea of the power of each state, that seems reasonable to me. Interesting how quickly assumptions and constraints change our ideas about how a system works, no?)  How do things play out? Well let us think it through: Suppose the proposed measure that this legislative body is deliberating upon is whether to locate a (necessary?) toxic waste dump in Cropland. We might expect this to be approved by the 49 representatives from Alsaka and the 47 from Bartleby, which would allow the measure to pass by majority vote. (Note that there is another assumption here, one we might do well to (re)consider later, namely that simple majority, which in this case would be 51 out of 100, is all that is needed to pass a measure.) Obviously 96 votes will suffice to pass the measure. That is to say: if both Alsaka and Bartleby favor a measure, then that measure will be approved by the legislative body.  But suppose, instead, that a measure were introduced to place the waste dump in Alsaka? Why, then we might expect that Bartleby and Cropland could agree to vote in favor of this measure, which would thus pass by a 51 to 49 count. A measure passed by 51 to 49 is just as binding as a measure passed by 96 to 4. This fact turns out to have a rather interesting consequence. In fact, we can now notice the following key fact: If two of the three states are in favor of a measure, then the measure will pass. This may be quite surprising, even disturbing. Especially since it shows that our intuition about the scaling of representatives to population might completely fail to scale the decision-making power in the way we had hoped. Alsaka has the same amount of power in this system as Cropland does, despite the fact that its population is over 12 times bigger. A citizen of Alsaka has less than the amount of power as a citizen of Cropland. It is not unreasonable to think that over time this sort of distortion away from equal representation might have rather significant effects upon the views citizens might have of the legitimacy of the political system.  Note that we have different ways we might think of the power in this system and how it is distributed. Based on previous ways we have been thinking about such things, we might choose to think of there being 100% of power that must be distributed. Then in this case we would say that each state has roughly 33.3% of the power. We could similarly declare that all the power adds to 1 and say that each state has power measured at 0.333.   There is nothing preventing us from declaring there to be any amount of power which must be distributed. We might set up our analysis such that 45 power units are available to be distributed in the system. Then our analysis would conclude in this case that each state has 15 power units. But can you see how this is really just introducing a rather arbitrary additional number into the process? Is this not rather less illuminating to say that Cropland has 15 of the 45 power units? It is easier just to say it has 33.3% of the power or 0.333 of the power.   "
},
{
  "id": "formalizing-weighted-4",
  "level": "2",
  "url": "formalizing-weighted.html#formalizing-weighted-4",
  "type": "Example",
  "number": "5.1.2",
  "title": "",
  "body": " Suppose a decade passes, and during that time 1500 people move from State Bartleby to Alsaka and 500 from Cropland to Alsaka (but all other births and deaths cancel out so the only changes are these relocations). Now what?  "
},
{
  "id": "formalizing-weighted-6",
  "level": "2",
  "url": "formalizing-weighted.html#formalizing-weighted-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "players weighted voting system weight quota "
},
{
  "id": "sec-no-power",
  "level": "1",
  "url": "sec-no-power.html",
  "type": "Section",
  "number": "5.2",
  "title": "The Power of No",
  "body": " The Power of No  Our purpose in this section is to explore how we might measure power in a weighted voting system by the ability to say No! to a measure and for that No! to matter. An easy first step is to say that if it were impossible that a No! from some player could matter, then this player has no power in the system. We might also say that player has zero power. We call such a player a dummy .  At the other end of this spectrum, if there is some player with so much weight that if they say No! to a measure then that measure can never pass, we say this player has veto power in the system. You may think that such a player must have all the power in the system, but this is actually not the case.   Consider the weighted voting system . Since Player 2 and Player 3 only add to a total weight of 3, this means they cannot pass a measure without Player 1. Thus, Player 1 has veto power. But notice that Player 1 cannot pass a measure on their own, because their weight is also 3, which is less than the quota, . Neither Player 2 nor Player 3 have veto power. But it also seems they may not be a dummies. (We will develop our abilities further to explore this question.)   It turns out that it is possible that more than one player might have veto power within a system:   Consider the weighted voting system . If we think about what is required to pass a measure in this system, we see that Player 1 is needed, but so is Player 2. Player 1 and Player 3, even if they agree, do not reach the total weight required by the quota . Similarly, Player 2 and Player 3, even if they agree, do not reach the quota. Thus, both Player 1 and Player 2 have veto power in this system. If either Player 1 or Player 2 say no to a measure, it will not pass. (It may be the case, now, that Player 3 is indeed a dummy. But we need, still, to develop our tools to be able to explore this.)   In order to systematically explore the Power of No (more usually called the Banzhaf power index ) we need to introduce the idea of a winning coalition . A winning coalition is any set of players which can pass a measure; that is, a winning coalition is any set of players whose total weight meets or exceeds the quota.  The other key idea to introduce is a critical player . A critical player in a winning coalition is any player who, if they leave the winning coalition, that coalition no longer has enough weight to pass a measure and is, thus, no longer a winning coalition. It is precisely this fact that leads us to call this way of thinking about power as the Power of No , since our method is tallying how often it is that a player changing their mind and saying no would matter.   How to Compute the Power of No     Write down all winning coalitions in the weighted voting system.    For each winning coalition, check each player in that coalition to see if they are a critical player. That is, check each player, one at a time, leaving the winning coalition and see if the remaining players form a winning coalition. Note that there may be zero, one, or multiple critical players in a winning coalition.    Determine how many times each player is a critical player. For Player call this number . Determine, also, the sum of all occurrences of any player being a critical player and call this sum . That is, find the sum of all the . The notation for this is     Each player's Banzhaf power is defined to be the fraction given by the number of times that player was critical divided by the total number of times that any player was critical. That is, the Banzhaf power, the Power of No, for Player is defined to be:       Note that if we compute the Power of No for each player in this way, the sum of all the powers is 1. Can you see why this is? Can you convince yourself this is true?  It is also worth remembering that instead of 1 we could think of this as 100%, and thus we can see that this approach is essentially imagining there to be some total amount of power, thought as 100%, which is then distributed amongst the players. Banzhaf power index, then, is one way of describing how that 100% of power is distributed amongst the players.  What is quite interesting is that this is not the only way to think about measuring power in such a system. But before we move on to another method, let us work through an example.   BANZHAF EXAMPLE   "
},
{
  "id": "sec-no-power-2",
  "level": "2",
  "url": "sec-no-power.html#sec-no-power-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dummy "
},
{
  "id": "sec-no-power-3",
  "level": "2",
  "url": "sec-no-power.html#sec-no-power-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "veto power "
},
{
  "id": "ex-veto",
  "level": "2",
  "url": "sec-no-power.html#ex-veto",
  "type": "Example",
  "number": "5.2.1",
  "title": "",
  "body": " Consider the weighted voting system . Since Player 2 and Player 3 only add to a total weight of 3, this means they cannot pass a measure without Player 1. Thus, Player 1 has veto power. But notice that Player 1 cannot pass a measure on their own, because their weight is also 3, which is less than the quota, . Neither Player 2 nor Player 3 have veto power. But it also seems they may not be a dummies. (We will develop our abilities further to explore this question.)  "
},
{
  "id": "ex-veto-multiple",
  "level": "2",
  "url": "sec-no-power.html#ex-veto-multiple",
  "type": "Example",
  "number": "5.2.2",
  "title": "",
  "body": " Consider the weighted voting system . If we think about what is required to pass a measure in this system, we see that Player 1 is needed, but so is Player 2. Player 1 and Player 3, even if they agree, do not reach the total weight required by the quota . Similarly, Player 2 and Player 3, even if they agree, do not reach the quota. Thus, both Player 1 and Player 2 have veto power in this system. If either Player 1 or Player 2 say no to a measure, it will not pass. (It may be the case, now, that Player 3 is indeed a dummy. But we need, still, to develop our tools to be able to explore this.)  "
},
{
  "id": "sec-no-power-7",
  "level": "2",
  "url": "sec-no-power.html#sec-no-power-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "winning coalition "
},
{
  "id": "sec-no-power-8",
  "level": "2",
  "url": "sec-no-power.html#sec-no-power-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "critical player "
},
{
  "id": "alg-banzhaf",
  "level": "2",
  "url": "sec-no-power.html#alg-banzhaf",
  "type": "Algorithm",
  "number": "5.2.3",
  "title": "How to Compute the Power of No.",
  "body": " How to Compute the Power of No     Write down all winning coalitions in the weighted voting system.    For each winning coalition, check each player in that coalition to see if they are a critical player. That is, check each player, one at a time, leaving the winning coalition and see if the remaining players form a winning coalition. Note that there may be zero, one, or multiple critical players in a winning coalition.    Determine how many times each player is a critical player. For Player call this number . Determine, also, the sum of all occurrences of any player being a critical player and call this sum . That is, find the sum of all the . The notation for this is     Each player's Banzhaf power is defined to be the fraction given by the number of times that player was critical divided by the total number of times that any player was critical. That is, the Banzhaf power, the Power of No, for Player is defined to be:      "
},
{
  "id": "ex-banzhaf-1",
  "level": "2",
  "url": "sec-no-power.html#ex-banzhaf-1",
  "type": "Example",
  "number": "5.2.4",
  "title": "",
  "body": " BANZHAF EXAMPLE  "
},
{
  "id": "sec-yes-power",
  "level": "1",
  "url": "sec-yes-power.html",
  "type": "Section",
  "number": "5.3",
  "title": "The Power of Yes",
  "body": " The Power of Yes  Suppose we find this focus on no-saying to be too negative. What if we were to try to measure how often saying yes might matter? This immediately presents certain conceptual challenges. To motivate the approach we will use, it may be useful to imagine the proposal, in the legislative body, of a measure that is very popular with the population as a whole. If we imagine all the ways that the players within the weighted voting system might raise their hands to indicate that they approve this measure, we could focus on precisely when the entire gallery of optimistic and hopeful onlookers might erupt into jubilant applause, knowing that, yes, the measure will pass. This is the lens that we will use to develop the idea of the Power of Yes.  As before, we need to define a couple terms. First, rather than building winning coalitions, in this case we imagine all the possible orderings of the players. That is, we can imagine all the possible orderings of them raising their hands in favor of the measure. We will not consider the possibility of two raising their hands at the same instant. (From what we know of physics and the nature of time this would be impossible anyway.) We will call these possible orderings sequential coalitions . Note, though, that unlike in the previous case, we do not consider any ordering that does not include all the players. There are technical reasons for this, but perhaps we might suggest a psychological-political reason for this as well, that once it becomes clear a measure will pass and also that it is popular, perhaps the remaining players choose to also vote in favor of the measure to, so to speak, be on the right side of history . (We shall note, here, again, that there are plenty of times in history that deeply immoral measures have been passed to great popular applause.) Within each sequential coalition we will be trying to identify the pivotal player , which is the player in the ordered list whose added weight, within the system, moves the measure from not yet approved to approved .   A remark on counting:  Though producing a list of all the sequential coalitions can be a somewhat arduous task, we can at least say, from the start, how many we must produce. This helps us to make sure we have not failed to list some ordering orderings which would doom our computation of the Power of Yes from the start. (For more on the ideas introduced here, you can read .)  How many orderings are there of one object? Just one. What about orderings of two objects, call them and . Well, we can order them or , correct? What about ordering three objects: A, B, and C? Six possible orderings.  What you might notice in that last example is that we can think of this as a process playing out in stages. How many choices are there for the first object in the ordering? Three choices. Now, once you've selected the first, how many choices are there for the second in line? Only two choices left. Then the remaining object must be last in line. This means there are orderings. And if there were four objects? Then there would be orderings.  You can see that this swiftly becomes cumbersome to write out, and so a notation has been created, factorial notation, which uses the exclamation point, ! . So instead of writing we can write . And instead of writing we can write . This is such a fundamental idea, and so natural, that as you become more familiar with these topics you may find yourself automatically thinking of as the number of ways to order objects .  It's worth noting, also, that and . So once we get to analysis of power in a weighted voting system with six or more players, we have a rather strenuous task to perform! (There are ways to cleverly save ourselves some work, but they require care and practice. For most of our analyses in this book, we will keep things on a more reasonable scale. There are also online tools available to carry out this sort of power analysis for us. We are working through the details so you can intuitively understand how those processes work, not so much so that you will drag yourself through onerous and extended power calculations by hand.)    How to Compute the Power of Yes     Create a list of all the possible orderings of the players within the weighted voting system. These are the sequential coalitions. (Note that this can be a nontrivial task.)    For each sequential coalition, determine which player in this ordering is the pivotal player. Note that each sequential coalition will have exactly one pivotal player.    Determine how many times each player is a pivotal player. For Player call this number . Note that the sum of the should be equal to where is the number of players. That is, it should always be the case that:     Each player's Shapley-Shubik power is defined to be the fraction given by the number of times that player was pivotal divided by the total number of times that any player was pivotal, which we already know is . That is, the Shapley-Shubik power, the Power of Yes, for Player is defined to be:       "
},
{
  "id": "sec-yes-power-3",
  "level": "2",
  "url": "sec-yes-power.html#sec-yes-power-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "sequential coalitions pivotal player "
},
{
  "id": "sec-yes-power-4",
  "level": "2",
  "url": "sec-yes-power.html#sec-yes-power-4",
  "type": "Remark",
  "number": "5.3.1",
  "title": "A remark on counting:.",
  "body": " A remark on counting:  Though producing a list of all the sequential coalitions can be a somewhat arduous task, we can at least say, from the start, how many we must produce. This helps us to make sure we have not failed to list some ordering orderings which would doom our computation of the Power of Yes from the start. (For more on the ideas introduced here, you can read .)  How many orderings are there of one object? Just one. What about orderings of two objects, call them and . Well, we can order them or , correct? What about ordering three objects: A, B, and C? Six possible orderings.  What you might notice in that last example is that we can think of this as a process playing out in stages. How many choices are there for the first object in the ordering? Three choices. Now, once you've selected the first, how many choices are there for the second in line? Only two choices left. Then the remaining object must be last in line. This means there are orderings. And if there were four objects? Then there would be orderings.  You can see that this swiftly becomes cumbersome to write out, and so a notation has been created, factorial notation, which uses the exclamation point, ! . So instead of writing we can write . And instead of writing we can write . This is such a fundamental idea, and so natural, that as you become more familiar with these topics you may find yourself automatically thinking of as the number of ways to order objects .  It's worth noting, also, that and . So once we get to analysis of power in a weighted voting system with six or more players, we have a rather strenuous task to perform! (There are ways to cleverly save ourselves some work, but they require care and practice. For most of our analyses in this book, we will keep things on a more reasonable scale. There are also online tools available to carry out this sort of power analysis for us. We are working through the details so you can intuitively understand how those processes work, not so much so that you will drag yourself through onerous and extended power calculations by hand.)  "
},
{
  "id": "alg-shapley-shubik",
  "level": "2",
  "url": "sec-yes-power.html#alg-shapley-shubik",
  "type": "Algorithm",
  "number": "5.3.2",
  "title": "How to Compute the Power of Yes.",
  "body": " How to Compute the Power of Yes     Create a list of all the possible orderings of the players within the weighted voting system. These are the sequential coalitions. (Note that this can be a nontrivial task.)    For each sequential coalition, determine which player in this ordering is the pivotal player. Note that each sequential coalition will have exactly one pivotal player.    Determine how many times each player is a pivotal player. For Player call this number . Note that the sum of the should be equal to where is the number of players. That is, it should always be the case that:     Each player's Shapley-Shubik power is defined to be the fraction given by the number of times that player was pivotal divided by the total number of times that any player was pivotal, which we already know is . That is, the Shapley-Shubik power, the Power of Yes, for Player is defined to be:      "
},
{
  "id": "sec-voting-notation",
  "level": "1",
  "url": "sec-voting-notation.html",
  "type": "Section",
  "number": "6.1",
  "title": "The Will of the Voters",
  "body": " The Will of the Voters  Right away as we think about elections and voting, we are introduced to a sort of abstract idea, which is the will of the voters . (We will set aside, for now, the terribly fraught question of who the voters are, a problem which we might plausibly argue has never actually been solved in a truly just way.) But if an election, some collective act of voting, is a process designed to make a decision, should it not also be designed for that decision to be most pleasing to the most people who voted in that election? For any question, it seems reasonable to imagine some ideal will of the people which the method for tallying votes is designed to reveal.   Choosing Pizza  12 children are choosing what kind of pizza they want for a birthday party. (The large pizza from this particular pizzeria has 12 pieces.) The options are cheese, pepperoni, or olive and onion. Five vote for cheese, four vote for pepperoni, and three vote for olive and onion. So they each get a piece of cheese pizza. Sounds like everything worked out as it should.  But let us think through this more carefully. What if the five who wanted cheese had olive and onion as their second choice (which means pepperoni was their last choice)? What if the four who wanted pepperoni also had olive and onion as their second choice (which means cheese was their last choice)? Does this still seem like a good outcome? We now know that seven of the 12 children will be eating the pizza (cheese) that is their last choice. On the other hand, if olive and onion had been ordered, then everyone would be eating either their first or second choice of pizza. It seems that, at least from certain points of view and with certain distributions of the opinions of voters, our decision to focus only on the top choice of every voter might still lead to outcomes that are not in alignment with the will of the people.    If you are tempted to object to the supposed ambiguity in the example above, consider another way we might have approached the situation: the children could vote on which pizza option should be eliminated first. Clearly cheese pizza would have been eliminated, since seven children, a majority (that is, more than half) would have voted to eliminate cheese pizza. What would have happened next? Can you see what pizza would then be chosen if this process was repeated with the two remaining pizza options?  You might also object, here, and say, well, those are two different methods, it should not surprise us, nor even perhaps disturb us, that they result in a different outcome. This is a good point! All that the above example really does is suggest that perhaps there might be some work to be done, mathematically, analytically, to better understand how we might evaluate the effectiveness and fairness of voting methods. There seems to be at least some ambiguity about what might best (and thus most fairly?) reflect the will of the people.  Finally, though we will work to understand various methods for discerning the will of the people, we should remember that a decision that accurately reflects the will of the people may not, by that fact, be affirmed as morally good. You will see this sometimes to be assumed in discussions of democracy and voting. But we would do well to recall that, at many times in the past, great evil has been affirmed or assented to by democratic processes. Consider the American South prior to 1865, the United States prior to 1964. Or consider Germany in 1933. At many times, the majority has not only incorrect but morally repugnant beliefs and practices. We may hope that democracy blunts or minimizes the chance of these sorts of outcomes, but we must not be naive.  In order to clearly think through this analysis, we need to develop some notation. How are we to capture the preferences of some finite collection of voters among some finite list of options, whether they be candidates or types of pizza to order?    A preference schedule for some set of voters collects the number of voters in favor of each possible ordering of the candidates.     The Preference Schedule for Pizza Voters  The table below is an example of a preference schedule. It completely summarizes the ballots cast by the 12 children trying to choose a pizza. At the top of each column is the number of ballots of that type. The rows correspond to first-, second-, and third-choices on those ballots. We will generally include the first column to remind us that this is what these rows mean. Note that the sum of numbers in the first row should always correspond to the total number of votes cast. In this case, .   12 Children Rank Pizza Type      5  4  3    1st  Cheese  Pepperoni  Olive and Onion    2nd  Olive and Onion  Olive and Onion  Pepperoni    3rd  Pepperoni  Cheese  Cheese      Such a table can be easily extended to as many rows as necessary. It is good to think about how many columns might be needed, though. With three candidates, we would never need more than six columns. Can you see why? It depends on the number of possible orderings of three candidates. If there were four candidates, the number of possible orderings of candidates rises to 24. With five candidates we might have 120 possible kinds of ballots cast. In all these cases we can still carry out the analyses that we will develop below. But you can see that the space of possible outcomes rises quite rapidly. (This is called the combinatorial explosion, and we will speak more about it in later sections.)  "
},
{
  "id": "ex-pizza-vote",
  "level": "2",
  "url": "sec-voting-notation.html#ex-pizza-vote",
  "type": "Example",
  "number": "6.1.1",
  "title": "Choosing Pizza.",
  "body": " Choosing Pizza  12 children are choosing what kind of pizza they want for a birthday party. (The large pizza from this particular pizzeria has 12 pieces.) The options are cheese, pepperoni, or olive and onion. Five vote for cheese, four vote for pepperoni, and three vote for olive and onion. So they each get a piece of cheese pizza. Sounds like everything worked out as it should.  But let us think through this more carefully. What if the five who wanted cheese had olive and onion as their second choice (which means pepperoni was their last choice)? What if the four who wanted pepperoni also had olive and onion as their second choice (which means cheese was their last choice)? Does this still seem like a good outcome? We now know that seven of the 12 children will be eating the pizza (cheese) that is their last choice. On the other hand, if olive and onion had been ordered, then everyone would be eating either their first or second choice of pizza. It seems that, at least from certain points of view and with certain distributions of the opinions of voters, our decision to focus only on the top choice of every voter might still lead to outcomes that are not in alignment with the will of the people.   "
},
{
  "id": "def-preference-schedule",
  "level": "2",
  "url": "sec-voting-notation.html#def-preference-schedule",
  "type": "Definition",
  "number": "6.1.2",
  "title": "",
  "body": "  A preference schedule for some set of voters collects the number of voters in favor of each possible ordering of the candidates.   "
},
{
  "id": "sec-voting-notation-9",
  "level": "2",
  "url": "sec-voting-notation.html#sec-voting-notation-9",
  "type": "Example",
  "number": "6.1.3",
  "title": "The Preference Schedule for Pizza Voters.",
  "body": " The Preference Schedule for Pizza Voters  The table below is an example of a preference schedule. It completely summarizes the ballots cast by the 12 children trying to choose a pizza. At the top of each column is the number of ballots of that type. The rows correspond to first-, second-, and third-choices on those ballots. We will generally include the first column to remind us that this is what these rows mean. Note that the sum of numbers in the first row should always correspond to the total number of votes cast. In this case, .   12 Children Rank Pizza Type      5  4  3    1st  Cheese  Pepperoni  Olive and Onion    2nd  Olive and Onion  Olive and Onion  Pepperoni    3rd  Pepperoni  Cheese  Cheese     "
},
{
  "id": "sec-bad-voting",
  "level": "1",
  "url": "sec-bad-voting.html",
  "type": "Section",
  "number": "6.2",
  "title": "What Can Go Wrong?",
  "body": " What Can Go Wrong?  In we may have already begun to suspect that we will need to be quite careful about how we think about what the behavior of a voting method should be. The usual approach to this question is to declare our ideas of fairness in an election. There are many such fairness criteria that are suggested and studied. We will focus our attention on four of them.  "
},
{
  "id": "sec-fairness-criteria",
  "level": "1",
  "url": "sec-fairness-criteria.html",
  "type": "Section",
  "number": "6.3",
  "title": "Four Ideas of Fairness",
  "body": " Four Ideas of Fairness   We will now declare, as carefully as possible, our ideas about what should happen in a voting method that is fair. By naming these ideas of fairness, we will be defining parameters for us to use in judging existing or future methods of voting. The process of determining whether a method of voting will always satisfy some criterion can be a rigorous task.  Of the four ideas of fairness that we will here propose, two may be thought of as static , resting only on the fixed preferences of the voters and a fixed list of candidates. The other two ideas of fairness may be thought of as dynamic , where either the preferences of the voters or the participation of candidates might change in particular ways.    Static Fairness Criteria    Majority Fairness Criterion   In an election, if some candidate has the majority of first-place votes, then this candidate should win.     The Condorcet Fairness Criterion   In an election, if some candidate would win all head-to-head matchups with other candidates, then that candidate should win the election.       Dynamic Fairness Criteria     Independence of Irrelevant Alternatives Fairness Criterion   In an election, if some candidate would win and some other non-winning candidate drops out of the election, then the original winning candidate should still win the election.     The Monotonicity Fairness Criterion   In an election, if some candidate would win and a subset of voters change their ballots only by moving that candidate higher on their ballots, then that candidate should still win.     "
},
{
  "id": "sec-fairness-criteria-2-2",
  "level": "2",
  "url": "sec-fairness-criteria.html#sec-fairness-criteria-2-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "static dynamic "
},
{
  "id": "def-majority",
  "level": "2",
  "url": "sec-fairness-criteria.html#def-majority",
  "type": "Definition",
  "number": "6.3.1",
  "title": "Majority Fairness Criterion.",
  "body": " Majority Fairness Criterion   In an election, if some candidate has the majority of first-place votes, then this candidate should win.   "
},
{
  "id": "def-condorcet",
  "level": "2",
  "url": "sec-fairness-criteria.html#def-condorcet",
  "type": "Definition",
  "number": "6.3.2",
  "title": "The Condorcet Fairness Criterion.",
  "body": " The Condorcet Fairness Criterion   In an election, if some candidate would win all head-to-head matchups with other candidates, then that candidate should win the election.   "
},
{
  "id": "def-iia",
  "level": "2",
  "url": "sec-fairness-criteria.html#def-iia",
  "type": "Definition",
  "number": "6.3.3",
  "title": "Independence of Irrelevant Alternatives Fairness Criterion.",
  "body": " Independence of Irrelevant Alternatives Fairness Criterion   In an election, if some candidate would win and some other non-winning candidate drops out of the election, then the original winning candidate should still win the election.   "
},
{
  "id": "def-monotonicity",
  "level": "2",
  "url": "sec-fairness-criteria.html#def-monotonicity",
  "type": "Definition",
  "number": "6.3.4",
  "title": "The Monotonicity Fairness Criterion.",
  "body": " The Monotonicity Fairness Criterion   In an election, if some candidate would win and a subset of voters change their ballots only by moving that candidate higher on their ballots, then that candidate should still win.   "
},
{
  "id": "sec-voting-methods",
  "level": "1",
  "url": "sec-voting-methods.html",
  "type": "Section",
  "number": "6.4",
  "title": "Four Voting Methods",
  "body": " Four Voting Methods   With the the ideas of fairness defined by the four Fairness Criteria above, let us now explore some methods of determining a winner in an election, once we have been provided with a preference schedule summarizing voter opinion on the candidates.  Two other things to keep in mind: first, that none of the following analysis is needed if there are only two candidates. When there are only two candidates, the problems we are seeking to solve do not arise. (But notice that preventing more than two candidates from pursuing office might indeed be anti-democratic. We should not assume that we may easily avoid complexity or paradox by ruling out, in advance, full participation of all those who would like to seek to serve in office.)  Second, though we will consider situations where each ballot provides a complete ranking of all the candidates, there are simple ways to adapt the results we will find to account for ballots with incomplete information. That is, an objection that not all voters would fill out their ballot completely and therefore no alternative methods should be considered is an invalid objection. (It is somewhat common to hear objections to alternative methods of voting, usually relying upon claims about the ignorance or laziness of voters. Ignorance and laziness in voting, when they occur, are, in the opinion of this author, likely to be the effect of poor voting methods and legislative and executive leaders who fail to address the real-world material needs of voters.)    The Plurality Method  The Plurality Method likely needs little introduction. It is the most familiar method to most people who have lived within democratic processes. It is very simple to set up, explain, and determining a winner is also quite straightforward.  Unfortunately, as we will see, it is quite prone to some rather serious problems. If you remember nothing else from all that follows, please remember this: the Plurality Method, despite its ease of use, should be replaced by other methods if the goal is to avoid rather serious negative behaviors. We will see why this is so.       Whichever candidate has received the most first-place votes is declared the winner.    If there is a tie between two or more candidates with the most first-place votes, the tie should be broken using a predetermined tiebreak method. (This could be to declare the winner is the one with the most second-place votes (and if that is also a tie using the third-place votes to break the tie, etc.), or could be determined by using one of the other voting methods.)       You can see that this is indeed a very simple method. In fact, voters need not even think about who their second or third or lower choices might be. In the USA this sort of indifference to lower choices has become so ingrained as to feel almost natural. But even if your favorite candy is a Theo chocolate bar, surely it matters whether your second choice is Necco Wafers or Skittles? Most of us have gradations of preference for most things, and perhaps it behooves us to be informed enough to learn these preferences when it comes to making decisions about who gets food, housing, and whether we should engage in war or support the starvation of children in the name of freedom and justice and democracy.  But we can be more specific about the failures of the Plurality Method. First, notice that is in fact an example of a bad behavior by the Plurality Method. In that case, pepperoni won the vote even though most of the children had pepperoni as their least favorite choice!    MORE HERE    MORE HERE    MORE HERE    So if the Plurality Method, despite all its popularity, is prone to fail in such disturbing ways, what alternatives might we have?    Instant Runoff Voting Method  The most commonly used alternative voting method, in political situations (as of 2025), is Instant Runoff Voting (IRV), also sometimes called Ranked Choice Voting (RCV). This method can be seen as an attempt to   "
},
{
  "id": "alg-plurality-method",
  "level": "2",
  "url": "sec-voting-methods.html#alg-plurality-method",
  "type": "Algorithm",
  "number": "6.4.1",
  "title": "",
  "body": "     Whichever candidate has received the most first-place votes is declared the winner.    If there is a tie between two or more candidates with the most first-place votes, the tie should be broken using a predetermined tiebreak method. (This could be to declare the winner is the one with the most second-place votes (and if that is also a tie using the third-place votes to break the tie, etc.), or could be determined by using one of the other voting methods.)      "
},
{
  "id": "ex-plurality-bad",
  "level": "2",
  "url": "sec-voting-methods.html#ex-plurality-bad",
  "type": "Example",
  "number": "6.4.2",
  "title": "",
  "body": "  MORE HERE    MORE HERE    MORE HERE   "
},
{
  "id": "sec-methods-and-fairness",
  "level": "1",
  "url": "sec-methods-and-fairness.html",
  "type": "Section",
  "number": "6.5",
  "title": "The Satisfaction of Fairness Criteria by Voting Methods",
  "body": " The Satisfaction of Fairness Criteria by Voting Methods  We have already seen some examples of voting methods satisfying or failing to satisfy Fairness Criteria. We will summarize those results here:  SUMMARY OF PREVIOUS RESULTS. Plurality violates Condorcet. Etc.  "
},
{
  "id": "sec-gerry-motivation",
  "level": "1",
  "url": "sec-gerry-motivation.html",
  "type": "Section",
  "number": "7.1",
  "title": "What Would Distortion Look like?",
  "body": " What Would Distortion Look like?  What could go wrong? As so often, we will begin with an example. To keep things easier to contemplate, let us assume that the entire population is eligible to vote and does vote in every election. Let us further assume that all are registered as either Purple Party or Orange Party, and that they are quite loyal to their parties. (If you are thinking that this is a strong set of assumptions, you are correct. Reflect a bit on whether, even so, the insights we might gain would still apply to the more complex real-world situation in the USA circa 2025.)   Purple Favoring Itself   The state of Omoo has 120,054 people in it, and thus should be represented in the nation's proportional-representation legislature by four representatives. The state government is currently controlled by the Purple Party, which has the responsibility, now, to draw the borders for the legislative districts which will be represented in the national legislature.     If the population is made up of 61,043 Purple voters and 59,011 Orange voters, what would be the most fair way for this state to be represented in the national legislature?    Is it possible that the boundaries be drawn so that the Purple Party gets three or even all four representatives?          Most fair would be two representatives for each party.    Yes, the Purple Party could have between 1 and 4 representatives in the legislature. The Orange Party could have between 0 and 3 representatives.          This is very similar to problems we have solved in earlier chapters. Since the Purple Party has 50.8% of the population and the Orange Party has 49.2% of the population, a 50% to 50% split of the representatives seems more fair than a 75% to 25% (or 100% to 0%) split.    We will explore visual expressions of this idea later, but aiming at roughly equal populations in each district (which is how the USA system works) and depending on the actual spatial distribution of the Purple and Orange voters, it is be possible that the Purple Party wins all four districts each by a narrow margin.       Now, you might respond, So what? There are close election results all the time! Why should we worry if Purple manages four close wins? True. And this is precisely what makes analysis of this sort of question quite challenging and tricky. How can we get a handle on when something is simply a result of random processes and the messy churn of human thought and action? Should we always just assume that things are essentially unbiased and safe? Or would it be more prudent to develop the tools and habits of investigation and reflection?  We should not minimize, though, the challenge here. As we move into the analysis of ever more complex systems, we also enter into situations where outcomes can be explained by a variety of factors, some of which are simply randomness and chance, others of which might be orchestrated by other humans or processes. This also means we may need to be more sophisticated in how we reflect and investigate. For example, in the situation described above, if the Purple Party won all four seats, each one by a narrow margin, after drawing the boundaries, we might want to find a way to look at the map of the legislative districts themselves to help us decide whether the districts made a certain natural sort of sense. How might we recognize a map of district boundaries that didn't seem to make sense ? What kind of tools would we have to develop to even speak coherently on such a question?  "
},
{
  "id": "sec-gerry-motivation-3",
  "level": "2",
  "url": "sec-gerry-motivation.html#sec-gerry-motivation-3",
  "type": "Example",
  "number": "7.1.1",
  "title": "Purple Favoring Itself.",
  "body": " Purple Favoring Itself   The state of Omoo has 120,054 people in it, and thus should be represented in the nation's proportional-representation legislature by four representatives. The state government is currently controlled by the Purple Party, which has the responsibility, now, to draw the borders for the legislative districts which will be represented in the national legislature.     If the population is made up of 61,043 Purple voters and 59,011 Orange voters, what would be the most fair way for this state to be represented in the national legislature?    Is it possible that the boundaries be drawn so that the Purple Party gets three or even all four representatives?          Most fair would be two representatives for each party.    Yes, the Purple Party could have between 1 and 4 representatives in the legislature. The Orange Party could have between 0 and 3 representatives.          This is very similar to problems we have solved in earlier chapters. Since the Purple Party has 50.8% of the population and the Orange Party has 49.2% of the population, a 50% to 50% split of the representatives seems more fair than a 75% to 25% (or 100% to 0%) split.    We will explore visual expressions of this idea later, but aiming at roughly equal populations in each district (which is how the USA system works) and depending on the actual spatial distribution of the Purple and Orange voters, it is be possible that the Purple Party wins all four districts each by a narrow margin.      "
},
{
  "id": "sec-gerry-wasted",
  "level": "1",
  "url": "sec-gerry-wasted.html",
  "type": "Section",
  "number": "7.2",
  "title": "One View on Distortion: Wasted Votes",
  "body": " One View on Distortion: Wasted Votes  One approach to analysis of possible gerrymandering is to investigate the idea of wasted votes . Though this term is expressive and easy to remember, it does seem to carry some negative connotation with it in the word wasted . We can imagine a booster of democratic processes objecting to the word, some sort of naively hopeful no vote is every truly wasted sentiment. It is pretty to hope so. It is also worth noting that the vague notion of wasting a vote seems more likely to arise in precisely the sort of two-party system dominant in the USA, especially in those localities that still run their elections using the Plurality Method discussed in . The idea of a wasted vote loses coherent meaning in an election using the Instant Runoff Voting Method, or the Borda Count Voting Method, or the Pairwise Comparisons Voting Method. Indeed, this seems one of the major commendable aspects of these methods in contradistinction to the Plurality Voting Method.  "
},
{
  "id": "sec-gerry-wasted-2",
  "level": "2",
  "url": "sec-gerry-wasted.html#sec-gerry-wasted-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "wasted votes "
},
{
  "id": "sec-gerry-howto",
  "level": "1",
  "url": "sec-gerry-howto.html",
  "type": "Section",
  "number": "7.3",
  "title": "Distorting on Purpose: How to Gerrymander",
  "body": " Distorting on Purpose: How to Gerrymander   Though the concept of wasted votes and the Efficiency Gap measure derived from them can be powerful tools for motivating our exploration of how a system might fail to reflect the preference of a significant portion of voters, they have some limitations. For one, there will always be some votes that are not reflected in the results. That is the nature of holding an election.  The frequent absurdity of discourse around these topics was brought into rather sharp focus in August 2025, when a Republican, not content with the currently right- distorted state of the USA, complained on a eugenics-inclined-billionaire-owned social media site about the fact that eight states have no Republican representation in the House of Representatives. Included in the list was the apparently outrageous case of Vermont, which has 32% of voters that vote Republican yet have zero Republicans in the House. Of course, Vermont has such a small population that it is apportioned only a single representative in the House. Was the tweeter arguing that 32% should be enough to claim that entire single representative for the Republicans?  The tool does require critical thinking, though. There are some subtleties to consider, though. It is perhaps best to think of the Efficiency Gap defined in the previous section as an alert that calls for more careful analysis of the boundaries drawn for the districts.  As a simple example: in the USA there has been a series of demographic movements called the Great Sort , which essentially reflects people moving to places that they perceive to have a population whose political beliefs and\/or values are more well aligned to their own. The person who chooses to move to rural Idaho and the person who chooses to move to the Capitol Hill neighborhood in Seattle will tend to have distinctly dissimilar political inclinations. (We are speaking only in tendencies and generalities here, of course. Rather, we should say we are speaking of probabilities, about which we will speak at much greater length later.)  The point, then, is that it would be good to be able to recognize, in the event of what seems to be possible irregularities, whether this has come to be from a sort of natural variation or rather has been engineered by those in control of drawing the boundaries. This sort of manipulation of boundaries to distort outcomes is precisely the behavior that is meant by the word gerrymandering .  As is so often the case, an extremely effective way to improve our ability to recognize when a system is being manipulated is to attempt to understand how we ourselves might manipulate it, given the chance.    How to Pack  Suppose you are a member of the Purple Party. Your state has a significant number of Orange voters, maybe even more Orange voters than Purple, but you would like to make sure the Purple Party is able to achieve more representation than would match the proportion of Purple Party voters.  Keeping in mind that the Efficiency Gap would reflect the distortion we are trying to achieve, perhaps we should think about how to make sure a lot of Orange Party votes are wasted.  KEEP GOING WITH PACKING    How to Crack  For the next strategy, let us consider the situation where we are an Orange Party official tasked with drawing the boundaries of the legislative districts in our state. The Orange Party has more voters in this state, and yet we would like to make sure that the representation is disproportionately Orange. How might we go about doing this?  KEEP GOING WITH CRACKING.   "
},
{
  "id": "sec-gerry-howto-2-5",
  "level": "2",
  "url": "sec-gerry-howto.html#sec-gerry-howto-2-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "gerrymandering "
},
{
  "id": "sec-gerry-analysis",
  "level": "1",
  "url": "sec-gerry-analysis.html",
  "type": "Section",
  "number": "7.4",
  "title": "Another View on Distortion: Naturality",
  "body": " Another View on Distortion: Naturality  1) HOW COULD WE DECIDE WHETHER SOMETHING WRONG HAS BEEN DONE? 2) OTHER EXPLANATION: BIRDS OF A FEATHER \/ GREAT SORT. 3) SHAPE OF DISTRICT -- NATURAL OR NOT? 4) HISTORY \/ CULTURE: BUT HOW IS THAT ENTANGLED WITH OLD BIASES? 5) REDLINING 6) TWO PARTIES AGAIN: AN ASSUMPTION THAT ONE MUST IDENTIFY WITH ONE OR THE OTHER. LIMITED RANGE OF IDEAS. BASELINE ASSUMPTIONS THAT ARE FORCED ON EVERYONE.  "
},
{
  "id": "sec-interest",
  "level": "1",
  "url": "sec-interest.html",
  "type": "Section",
  "number": "8.1",
  "title": "Interest and Time",
  "body": " Interest and Time   We will take the idea of money as given, though, again, one must keep in mind that it is only a contingent set of human practices that allow it to so thoroughly organize our lives.  Once money is posited as part of the system, as a sort of universal unit of exchange that can provide access to goods and services, necessary and frivolous alike, the issue of time also presents itself. Specifically, how does (or should?) time and money interact. One way is that you do or will eventually trade away part of your life to your boss, a portion of each of your finite number of days, in exchange for money. This money can, in theory, then be used to provide food and shelter and medical care to you and those you love.  Throughout this book, we have often found ourselves in pursuit of equivalents. (Or equivalence .) Here we find another needed pursuit: suppose you need money right now and someone else has that money. Further, that person does not need the money they have for use right now. They could give the money to you for you to use for the needed food or housing or medical care. They might ask only for the same amount of money in return at some future (specified or unspecified) date. This rarely occurs. Generally, a larger amount of future money is expected in return.  There are a variety of reasons that might be given for this expectation. We might even view some of them as, more or less, reasonable. What we must never do is lose sight of the fact that any such reason runs the risk of becoming so encrusted, even completely obscured by habit and privilege, that it becomes an item of faith upon which the lives and well-being of vulnerable people will be sacrificed without hesitation.  So let us present the reasons that the future repayment might be expected to be larger than the original loan amount, wary and with full awareness of the ways these reasons can be used to justify privation, want, and exploitation of vulnerable persons.     Risk: the borrower may not pay the agreed future amount, either because they will not or cannot. Thus, the creditor should be compensated for taking this risk and the amount repaid should be larger than that loaned.    Lost access to the loaned money: the creditor no longer has the use of the loaned money in the interval between loaning it and being repaid. Thus, the creditor should be compensated for this decrease in their financial autonomy and the amount repaid should be larger than that loaned.    Inflation: historically, on average, the value of money has a tendency to decrease. This means a dollar now tends to be able to purchase more than a dollar in a month or a year or a decade. (when I was a teen, it cost $7 to see an evening movie. Nowadays, a teen would watch it free via torrent on their phone. But if they went to the theater to see an evening movie it would cost around $15.) Since a dollar now will (usually) buy less than a dollar in the future, the creditor should be compensated to mitigate this decay in purchasing power and the amount repaid should be larger than that loaned.       A First Example   Interest: Borrowing and Repaying  Mary needs $100 to buy food for her four children. Richard has $100 he is not using and will not need for a month. He agrees to loan Mary money to feed her children as long as she will pay him back an extra 10% at the end of the month. Mary has little choice but to agree.  How much does Mary pay at the end of the month? We know from what we learned in that 10% of $100 is: So Mary will repay the original $100 plus the extra $10 for a total of $110. We call the $10 the interest . We call the 10% the interest rate for the period of one month.     Simple Interest  Suppose you were to put money into a savings account at some financial institution. You should think of this as you giving a loan to this institution. We are often trained or expected to think of this as the institution doing us the favor of protecting our money. It is true that a bank tends to be more difficult to rob than a person with cash. But the more important aspect of this exchange is that you are granting the institution the use of that money for some period of time until you take it out of the institution again. Thus, according to the logic described above, the institution should pay you some interest for the use of this money. (We will later discuss what benefit this has for the institution and what use might mean in this context.)  Suppose you place $1000 into this institution, which agrees to pay you a 1% interest payment on this amount for each month that you leave it in the bank. This interest payment would thus be: That is, the bank would pay you $10 at the end of the first month. If you left the $1000 in the bank for another month, you would be given another $10 payment by the bank. And so on.  This approach to the practice is called simple interest and we would say you were earning monthly 1% simple interest. We can even form a simple formula to summarize this situation. If you deposit some amount earning a per time period simple interest rate of for of these time periods, how much money, , would you now be entitled to withdraw from the bank?  You would be entitled to: This is worth thinking through. But it should not be too confusing. Each time period that passes, the bank must give us a new amount based on a percentage of the original deposit, which is . That amount is the same every time, . So if it has been paid times? Then has been added to the original amount of . The other forms are all merely algebraic adjustments.   An Example of Simple Interest   Marty places $600 into a bank which will pay them 4% simple interest every two months. How much money can Marty take out of this account if they leave it in the bank for eight months?     That is, $696.    In one sense, we are simply plugging in the appropriate values of the variables. Since $600 is deposited, this means that . Since the simple interest rate for every two months is 4%, we have . We must be slightly careful with the eight months, but if the money is in the bank for eight months and the period for paying interest is two months then because we know that the interest will be paid four times. That is, .  We can also think it through chronologically, to help us develop our intuition about money and its relationship to time in such situations as this. With simple interest, the interest payment is the same every time so we can simply compute what that payment is. In this case, 4% of $600 is . So every two months, Marty gets $24 added to their account. This happens four times: after two months, after four months, after six months, and after eight months. So the total will be: All the formula has done is to somewhat automate this thinking for us. It may not matter much in a case like this with only a few interest payments, but if we were considering hourly interest payments that were adding up over the course of decades, we might be rather grateful to relinquish the payment-by-payment viewpoint.    This all seems quite simple, and is. (It is called simple interest after all.) Yet there remains a fine point we should notice. If, as we have described, the money is not removed from the bank, we have a strange situation. At the start, the bank was paying a percentage of the money placed there. But as time goes along that amount sitting in the bank has grown. Yet the bank keeps paying the same fixed payment, based only on the original amount rather than the new larger amount that the customer could withdraw if they chose. We will leave aside the tricky question of what exactly is going on here. (Where did this money come from? Did a new stack of bills burst into existence somewhere deep in the bank's vaults?) Let us just notice that the customer is now allowing the bank access to more money than at the start. Yet the bank is still only paying that original amount of interest? The technical term (beyond the scope of this course and text) for discussing this aspect of the behavior of the system is force of interest . We would say that in the context described, there is a declining force of interest, which benefits the borrower (in this case the bank) and is not in favor of the creditor (in this case the customer).  The more common practice, then, for computing interest is the form that keeps the force of interest constant. That practice is called compound interest .    Compound Interest  We should use caution when discussing a situation involving two parties and in which one party has more money than it needs and the other party has less money than it needs. Still there is an idea of fairness lurking here, which is that if the amount of money the bank is holding has increased then the bank should be paying a larger amount of interest in return for control of that larger amount of money.  You might already have an intuition about this. All that needs to be done is to change the starting point. The problem with the simple interest situation is that it is always looking back to the original amount of money. What should happen instead? The interest should be computed based on the current amount of money in the account! We just need to be updating our perspective.   We might also conceptualize this as taking the money out and re-depositing it at each period, thus updating the in the simple interest formula each time. This is also another way to see how compound interest has a certain logic to it: why should the creditor have to show up, withdraw and then re-deposit the money to avoid getting a lower and lower monetary benefit? Rather, the process should update itself. This is what compound interest does.   As before, there is a formula we might use. We present it in a few different forms to allow for different angles on understanding it intuitively. In this formula, is the initial amount deposited (or, equivalently, loaned), is the per-period interest rate (the percent increase each time period), and is the number of time periods that the money is left in the account (or, equivalently, no payments are made by the borrower). If we look at this formula, remember that an exponent is just instructing us to repeatedly multiply by some factor.  This is easily demonstrated with an example. We will keep most details the same as before, only switching to compound interest instead of simple interest.   An Example of Compound Interest   Marty places $600 into a bank which will pay them 4% compound interest every two months. How much money can Marty take out of this account if they leave it in the bank for eight months?    $701.92    One way to think about this is step-by-step. The interest will be paid four times.   After two months, the new amount in the account is: Notice that after one time period, the result is the same as for simple interest, $624. This should have been your expectation!    Four months into the process, the interest is paid again, but now on the new amount:  This is not a very large change, but you can see that this amount is different, slightly more, than what would be in the account under simple interest.    We can repeat this twice more for the six-month mark:  And for the eight-month mark:  Now you may notice a strange thing here: fractions of a cent. If you were the bank customer and were to look at your account information at these times, you would see an amount rounded to the nearest cent. This gives our final answer: $701.92       The intermediate steps in the solution given above are written in a variety of ways precisely to give you intuition about the formula. Notice that at each stage, the previous amount of money is being multiplied by the factor . This is precisely the number that increases the amount by 4% each time! This, in turn, explains the exponent and why that exponent should be 4. The interest was paid four times. The amount in the account was increased by 4% four times. Thus: But see how much more compact that is than to step through the process one interest-period at a time? In this example we can do it either way and it is not terribly different in effort, but what if we wanted to know how much money there would be in the account after 80 months? Or 120 months? In each of those cases it would be frustrating and boring to go step by step through the process, yet to type in the formula or is essentially the same amount of work as for the case of eight months.  A relatively simple idea! But of course, nothing can be left quite so simple, especially not by bankers. This is the perfect place for a great quote from the play by Bertolt Brecht, The Threepenny Opera : What is the robbing of a bank compared to the founding of a bank?     APR and Compound Interest  What you will most often see, when interest rates are being reported for an account or loan, is an APR , which stands for annual percentage rate . This number is tricky and often has a huge amount of fine print associated with it. Setting aside those considerations, we will focus on understanding its use in practical situations. The key to all of this is to understand that, despite the words that make up the name for this concept, it does not tell you the annual percentage increase in the account if you left it alone for a year.   So, how to understand APR? The good news is that we need only make a small adjustment to the compound interest formula above. Where that introduction of compound interest focused on the percent change over each period of interest payment, the APR imagines dividing that percentage by however many times per year that the interest is being paid.  To be explicit: if a savings account is paying 4% APR compounded monthly, then the per month interest rate is . Any time we are talking about an actual percent change in the amount for some time period, we call that the effective interest rate for that time period. So a 4% APR compounded monthly (also sometimes described as a 4% monthly APR or a 4% APR paid monthly) means that the monthly effective interest rate is that 4% divided by 12. We think of that 4% as being divided by the number of times that interest is paid in that year. (Thus for a daily APR of 4% the effective interest rate each day would be .)  But this all means we have to make not one but two adjustments to the compound interest formula. One adjustment is to the percent change piece: no longer will it be just the rate , now it will be the APR (in decimal form) divided by the number of times per year that interest is paid. The second adjustment is to the exponent. Where in the previous version of the formula, we defined to be the number of periods for which interest was paid, that is, the number of compounding periods, we will now switch to thinking of always being measured in years. Think of this as a shift called for by our switch to the APR viewpoint. (Remember, that A in APR stands for annual .)  So the new formula for compound interest will be as follows: If the APR is compounded times per year for years, and the initial amount invested is , then the amount in the account after those years will be: As always, let us pause a moment to try to fill in the intuition about this formula. Why does it do what we claim it does? Remember that what we are trying to do is to allow the percent increase to be applied as many times as makes sense. If the interest amount is added times per year and the money is left in the account for years, then interest will be paid times. That means that whatever percent increase, per period, we want to apply must be applied times, and that is precisely what the exponent accomplishes. As for that percent increase: each of the times per year it is paid, that percent is the APR , in its decimal form, divided by the number of times per year the interest is paid. So the owner of the account receives interest increases times each year. So the factor to increase that original deposit of is the usual . The exponent on this factor repeats the interest payments for the proper number of times.   An Example of Compound Interest with APR   Gilberte would like to save some money to purchase a proper memorial stone for her lover, killed in the war. She has $500 and has found a bank that offers a savings account that pays an APR of 3% compounded monthly. If she makes this deposit and leaves the money in the bank for two years, how much money does she have?    $530.88    In a situation like this, we can lean on the formula. The only trick is to make sure we have interpreted the details of the problem correctly and translated those details into the proper values for each variable. In this case:   The amount deposited is not determined any differently from previous interest formulas: since Gilberte is depositing $500 we know that . So far we have:     The APR is 3% compounded monthly. This gives us two pieces of information. First, the rate . Equally important, the monthly compounding tells us that the interest will be paid 12 times per year, so . Thus we now have:     Finally, we are told that Gilberte plans to leave the money in the savings account for two years without any additional deposits or withdrawals. That means that the final variable, representing time in years, should be . Thus:        Before we move on, we should note one other fact about this situation. Once the APR, compounding period, and initial deposit have been set, the only variable that affects the balance in the savings account is time, . That means we could, as in , define the current amount in the account as a function of that one variable. That is, if, as in the example, we know that then we may write the function:  The only thing we should be very careful about in such a situation is that we should technically only trust this formula for values of that (in this case) correspond to of a year. That is: since this formula is designed to represent money in the account just after an interest payment has been added to the amount in the account, we should only use the formula for values of that correspond to those sorts of moments. An easy way to see why this might be is to think about using it for some value of that corresponds to one week after the most recent interest payment. Since this value of would be larger than it was when that interest payment was made, the amount in the account would, according to the formula, be larger too. But the amount in the account does not actually change until the next interest payment, roughly three weeks after this. So the theoretical amount suggested by the formula only matches the true amount in the account at those moments when an interest payment has just been added to the account. That is, only for those moments when is something equally divisible by .     For the following problems, the savings account in the Alsaka Credit Union has an APR of 4%, compounded monthly.     Casper just won a tennis tournament and wants to place his prize money in a savings account in the Alsaka Credit Union. He deposits $4000 into the account and then forgets about it for eight years. How much money is waiting for him when he finally remembers about the account?    Casper will have $5505.58 in eight years.      Ana wants to save up money to take a fancy vacation, but she won't have enough release time from her job until three years from today. She has quite a bit of spare cash at the moment and would like to deposit some of that cash into an Alsaka Credit Union savings account so that it will have grown to $5000 in four years.    If you write down the usual equation, which variables have values that have been provided to you and which one does not? If there is only one variable whose value you do not know, how might you determine the value of that variable?    Ana should deposit $4435.49.      A deposit of $1000 was placed into an account for Franz at Alsaka Credit Union. His father says that he can only withdraw money from the account when the amount has increased to $3000. If Franz only checks at the end of each year, how many years will he have to wait before he can withdraw some money?    One way to approach this is to try various values for . Or you could use a spreadsheet program and build a table with these values. Or, as with the previous problem, you could fill in the values of all the variables you know and see if there is some way to use algebra to find the value of the one variable you do not know. (This requires the use of logarithms, which you may never have seen.)        Annual Yield  Despite APR being a (supposed) attempt at a clear numerical measure to be able to compare alternative savings or credit\/loan opportunities, there remains some difficulty. Since a savings account with 5% APR compounded monthly will behave differently from a savings account 5% APR compounded quarterly (four times per year) it would be nice to have a measure that distinguishes between the two of them. In fact, it can be even more tricky. For example, money grows faster in a account with an APR of 8% compounded daily than in an account with an APR of 8.05% compounded quarterly! (How would you convince yourself that this is true?)  One way to resolve this is, as is so often, to find a common perspective from which to view the situation. In this case, we will focus on the growth of money over the course of a year. That is, we will introduce the idea of annual yield . Yield is, of course, a new word for us in this context. Among other connotations it includes a hint of agricultural meaning. We can imagine the idea of sowing a certain amount of seed in a field and then checking, upon harvest, how much more of the crop we have been able to produce. The idea is no more complex than this: if some amount of money was placed into this account for a year, by what percent will it have increased?  Equivalently: what annual effective interest rate would grow the money at the same (yearly) rate as the given APR? If we know the APR, , the number of times compounded per year for the APR, , then we seek some annual effective interest rate, , which grows the money at an equivalent rate over the course of one year. This immediately suggests the equation that we should set up: the left side of the equation is the amount function for APR and the right side is the accumulation function for an annual effective interest rate: But we can make this even easier to solve. We have already said we are seeking equivalence over the course of a single year, which means we set . Better still, since is on each side of the equation, it can be divided away! (This makes sense because we are only seeking the percent change over the course of the year, and the percent change would be the same for a deposit of $1 as it would for a deposit of $1000 or $1,000,000.) Thus: And since we seek and have been provided with and , we thus have a formula for simply by subtracting 1 from each side of the equation: As is often the case, we might also sometimes want to know what APR would realize some given yield. We can also answer this quickly, though it requires finding an th root. Consider the following examples to see more about the use of each.   Finding the Annual Yield from APR   Alyosha has been instructed by his monastery to invest some of the order s funds into a savings account which has an annual yield of at least 5.25%. The nearby Leningrad Credit Union offers a savings account with a 5.2% APR compounded daily (that is, 365 times per year). Can Alyosha invest the monastery s funds there?    Yes. The annual yield is approximately 5.337%.    Use and set and .     Finding the APR that will generate some Annual Yield   Ivan believes in the existence of a savings account that will pay interest, compounded monthly, at an APR that will generate an annual yield of 8%. He learns of a credit union in Moscow that has a monthly APR. What percent monthly APR would justify Ivan's belief?    An APR of approximately 7.72%, compounded monthly, will have an annual yield of 8%.    Use and set and .     "
},
{
  "id": "ex-time-interest",
  "level": "2",
  "url": "sec-interest.html#ex-time-interest",
  "type": "Example",
  "number": "8.1.1",
  "title": "Interest: Borrowing and Repaying.",
  "body": " Interest: Borrowing and Repaying  Mary needs $100 to buy food for her four children. Richard has $100 he is not using and will not need for a month. He agrees to loan Mary money to feed her children as long as she will pay him back an extra 10% at the end of the month. Mary has little choice but to agree.  How much does Mary pay at the end of the month? We know from what we learned in that 10% of $100 is: So Mary will repay the original $100 plus the extra $10 for a total of $110. We call the $10 the interest . We call the 10% the interest rate for the period of one month.  "
},
{
  "id": "subsec-simple-interest-4",
  "level": "2",
  "url": "sec-interest.html#subsec-simple-interest-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "simple interest "
},
{
  "id": "ex-simple-interest",
  "level": "2",
  "url": "sec-interest.html#ex-simple-interest",
  "type": "Example",
  "number": "8.1.2",
  "title": "An Example of Simple Interest.",
  "body": " An Example of Simple Interest   Marty places $600 into a bank which will pay them 4% simple interest every two months. How much money can Marty take out of this account if they leave it in the bank for eight months?     That is, $696.    In one sense, we are simply plugging in the appropriate values of the variables. Since $600 is deposited, this means that . Since the simple interest rate for every two months is 4%, we have . We must be slightly careful with the eight months, but if the money is in the bank for eight months and the period for paying interest is two months then because we know that the interest will be paid four times. That is, .  We can also think it through chronologically, to help us develop our intuition about money and its relationship to time in such situations as this. With simple interest, the interest payment is the same every time so we can simply compute what that payment is. In this case, 4% of $600 is . So every two months, Marty gets $24 added to their account. This happens four times: after two months, after four months, after six months, and after eight months. So the total will be: All the formula has done is to somewhat automate this thinking for us. It may not matter much in a case like this with only a few interest payments, but if we were considering hourly interest payments that were adding up over the course of decades, we might be rather grateful to relinquish the payment-by-payment viewpoint.   "
},
{
  "id": "subsec-simple-interest-7",
  "level": "2",
  "url": "sec-interest.html#subsec-simple-interest-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "force of interest "
},
{
  "id": "subsec-simple-interest-8",
  "level": "2",
  "url": "sec-interest.html#subsec-simple-interest-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "compound interest "
},
{
  "id": "subsec-compound-interest-4",
  "level": "2",
  "url": "sec-interest.html#subsec-compound-interest-4",
  "type": "Remark",
  "number": "8.1.3",
  "title": "",
  "body": " We might also conceptualize this as taking the money out and re-depositing it at each period, thus updating the in the simple interest formula each time. This is also another way to see how compound interest has a certain logic to it: why should the creditor have to show up, withdraw and then re-deposit the money to avoid getting a lower and lower monetary benefit? Rather, the process should update itself. This is what compound interest does.  "
},
{
  "id": "ex-compound-interest",
  "level": "2",
  "url": "sec-interest.html#ex-compound-interest",
  "type": "Example",
  "number": "8.1.4",
  "title": "An Example of Compound Interest.",
  "body": " An Example of Compound Interest   Marty places $600 into a bank which will pay them 4% compound interest every two months. How much money can Marty take out of this account if they leave it in the bank for eight months?    $701.92    One way to think about this is step-by-step. The interest will be paid four times.   After two months, the new amount in the account is: Notice that after one time period, the result is the same as for simple interest, $624. This should have been your expectation!    Four months into the process, the interest is paid again, but now on the new amount:  This is not a very large change, but you can see that this amount is different, slightly more, than what would be in the account under simple interest.    We can repeat this twice more for the six-month mark:  And for the eight-month mark:  Now you may notice a strange thing here: fractions of a cent. If you were the bank customer and were to look at your account information at these times, you would see an amount rounded to the nearest cent. This gives our final answer: $701.92      "
},
{
  "id": "subsec-apr-compound-2",
  "level": "2",
  "url": "sec-interest.html#subsec-apr-compound-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "annual percentage rate "
},
{
  "id": "subsec-apr-compound-4",
  "level": "2",
  "url": "sec-interest.html#subsec-apr-compound-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "effective interest rate "
},
{
  "id": "ex-apr-compound-1",
  "level": "2",
  "url": "sec-interest.html#ex-apr-compound-1",
  "type": "Example",
  "number": "8.1.5",
  "title": "An Example of Compound Interest with APR.",
  "body": " An Example of Compound Interest with APR   Gilberte would like to save some money to purchase a proper memorial stone for her lover, killed in the war. She has $500 and has found a bank that offers a savings account that pays an APR of 3% compounded monthly. If she makes this deposit and leaves the money in the bank for two years, how much money does she have?    $530.88    In a situation like this, we can lean on the formula. The only trick is to make sure we have interpreted the details of the problem correctly and translated those details into the proper values for each variable. In this case:   The amount deposited is not determined any differently from previous interest formulas: since Gilberte is depositing $500 we know that . So far we have:     The APR is 3% compounded monthly. This gives us two pieces of information. First, the rate . Equally important, the monthly compounding tells us that the interest will be paid 12 times per year, so . Thus we now have:     Finally, we are told that Gilberte plans to leave the money in the savings account for two years without any additional deposits or withdrawals. That means that the final variable, representing time in years, should be . Thus:       "
},
{
  "id": "exercises-interest-1-2",
  "level": "2",
  "url": "sec-interest.html#exercises-interest-1-2",
  "type": "Exercise",
  "number": "8.1.4.1",
  "title": "",
  "body": "  Casper just won a tennis tournament and wants to place his prize money in a savings account in the Alsaka Credit Union. He deposits $4000 into the account and then forgets about it for eight years. How much money is waiting for him when he finally remembers about the account?    Casper will have $5505.58 in eight years.   "
},
{
  "id": "exercises-interest-1-3",
  "level": "2",
  "url": "sec-interest.html#exercises-interest-1-3",
  "type": "Exercise",
  "number": "8.1.4.2",
  "title": "",
  "body": "  Ana wants to save up money to take a fancy vacation, but she won't have enough release time from her job until three years from today. She has quite a bit of spare cash at the moment and would like to deposit some of that cash into an Alsaka Credit Union savings account so that it will have grown to $5000 in four years.    If you write down the usual equation, which variables have values that have been provided to you and which one does not? If there is only one variable whose value you do not know, how might you determine the value of that variable?    Ana should deposit $4435.49.   "
},
{
  "id": "exercises-interest-1-4",
  "level": "2",
  "url": "sec-interest.html#exercises-interest-1-4",
  "type": "Exercise",
  "number": "8.1.4.3",
  "title": "",
  "body": "  A deposit of $1000 was placed into an account for Franz at Alsaka Credit Union. His father says that he can only withdraw money from the account when the amount has increased to $3000. If Franz only checks at the end of each year, how many years will he have to wait before he can withdraw some money?    One way to approach this is to try various values for . Or you could use a spreadsheet program and build a table with these values. Or, as with the previous problem, you could fill in the values of all the variables you know and see if there is some way to use algebra to find the value of the one variable you do not know. (This requires the use of logarithms, which you may never have seen.)   "
},
{
  "id": "subsec-yield-3",
  "level": "2",
  "url": "sec-interest.html#subsec-yield-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "annual yield "
},
{
  "id": "ex-yield-from-apr",
  "level": "2",
  "url": "sec-interest.html#ex-yield-from-apr",
  "type": "Example",
  "number": "8.1.6",
  "title": "Finding the Annual Yield from APR.",
  "body": " Finding the Annual Yield from APR   Alyosha has been instructed by his monastery to invest some of the order s funds into a savings account which has an annual yield of at least 5.25%. The nearby Leningrad Credit Union offers a savings account with a 5.2% APR compounded daily (that is, 365 times per year). Can Alyosha invest the monastery s funds there?    Yes. The annual yield is approximately 5.337%.    Use and set and .   "
},
{
  "id": "apr-from-yield",
  "level": "2",
  "url": "sec-interest.html#apr-from-yield",
  "type": "Example",
  "number": "8.1.7",
  "title": "Finding the APR that will generate some Annual Yield.",
  "body": " Finding the APR that will generate some Annual Yield   Ivan believes in the existence of a savings account that will pay interest, compounded monthly, at an APR that will generate an annual yield of 8%. He learns of a credit union in Moscow that has a monthly APR. What percent monthly APR would justify Ivan's belief?    An APR of approximately 7.72%, compounded monthly, will have an annual yield of 8%.    Use and set and .   "
},
{
  "id": "sec-loans",
  "level": "1",
  "url": "sec-loans.html",
  "type": "Section",
  "number": "8.2",
  "title": "Understanding Loans",
  "body": " Understanding Loans   We have spent quite some time on savings accounts and using that context to understand interest in general. The hope is that we may now lean on the beginnings of your intuition about interest as we move into the more complex financial objects: loans.  We will use the terms borrower and lender throughout this section. The borrower receives an amount of cash in the present. They get money right now, in return for a promise that they will pay money back to the lender in the future. The repayment might take place all at once or might be accomplished by a series of payments, and these payments in turn might all be the same amount or they might change in amount over time. As long as we are careful about how we think about the agreement between the two parties, we will be able to understand how these payments can be in alignment with agreed-upon interest rates associated with the loan.  Loans are an almost inescapable fact of modern life under capitalism. The granting or refusal to grant loans is a sometimes brutal expression of power, with effects upon whether families can secure reliable housing. Historically, this tool has been wielded in biased ways. It is still wielded in biased ways. (We will discuss ideas around credit scores and risk analysis in .)  The chances are good you and your family are already enmeshed in loan agreements, whether related to housing or also possibly related to your payments for your education.    Single Payment Loans  A loan is merely a financial agreement. Money is provided in the present by one party, the lender, and this money is given to the other party, the borrower. It is agreed between the two parties that the borrower will provide money at one or more times in the future. A loan is nothing more than this. We will bring in ideas of interest and even more complicated thinking but in the end a loan is only this: the borrower receives money now and will return money in the future. If you give your friend $1000 and they say, I'll pay you back $1100 in a couple years, then the two of you have agreed upon a loan. The conditions described do imply an annual interest rate for that loan (or even imply a monthly APR, if you wanted to think it through that way) but the two of you need not ever name or even think about the interest involved. You have agreed upon what each of you will do, so the situation is a loan.  When, as described, the loan consists only of two payments, one in each direction, the situation is essentially equivalent to the savings account examples we saw in . Remember, when one places money into a savings account one is loaning money to the bank!   Just think how much ideological effort has gone into getting us all to think about the bank as serving the customer when in fact it is receiving a loan from us. Once you begin thinking carefully about these processes it becomes impossible to ignore how much shaping of our thought has taken place down through the years.   Since it is the same situation, we need not build up any new apparatus to answer such a question.   A Loan under Compound Interest with Single Repayment   Bildad hates to borrow money, but he really needs a new sail for his whaling ship. He can get one and get it fitted to his ship for $200. His colleague Peleg agrees to loan the $200, to be repaid after three years when the ship returns with its valuable cargo. Considering the risk involved the pair agree that an interest rate of 6%, compounded once at the end of each year, seems fair. How much money will Bildad pay Peleg in three years to satisfy the requirements of the loan?    Bildad will pay Peleg $238.20.    Recall what we said about changing perspectives: We are really asking how much Peleg will have in a savings account after three years if he is receiving a compound interest payment of 6% at the end of each year. The deposit is the amount paid to Bildad, $200. The number of interest periods is three, since the interest is charged each year. Thus, .  So, using our formula in this new context we get:     A more usual situation for loans is that the single payment to the borrower in the present is balanced by multiple future payments. Let us begin to explore these now.    Making Interest Payments Along the Way  A somewhat unusual way to repay a loan is described in this section. We will not explore it deeply, but it is included in the hope that understanding the logic of this approach to repayment will help ground future intuition about more complicated repayment schemes.  As always, remember that when we speak of logic in this context, we are referring to analysis of a hoped-for (or purported?) internal coherence of the practices surrounding these financial instruments, not endorsing the practices as natural or moral or efficient or good.  If we think about Bildad and Peleg and their agreement in , we can imagine Peleg perhaps having second thoughts. As they sit across from each other, Peleg imagines that it might be nice to receive some small amounts of money in the meantime so that he can take care of maintenance of his own around the boatyard or the house. They already have an agreement about the interest rate, no reason to reopen all of that negotiation. But Peleg might ask that Bildad pay the interest payments at the end of each year. How would this then play out?   Interest-Only Payments on a Loan   Bildad has borrowed $200 and agreed to pay the 6% annual interest at the end of each year as well as the full amount at the end of the loan, after three years. What payments are made by Bildad to Peleg and when does he make them?    Bildad pays $12 after one year, $12 after two years, and $212 after three years.    At 6% per year, Bildad will owe Peleg how much at the end of the first year? We can use the usual formula: Note the third step in our arithmetic: . Here we can see an important distinction: there is the original loan amount, $200, and the interest amount at that moment in time, $12. As we move deeper into examination of loans, we will need to pay close attention to this sort of distinction. The point is that in this payment scheme, Bildad makes a payment of $12 which reduces the amount he owes, at that moment, to the original $200. The interest then begins growing once more. We will often say that the interest accrues .  Interestingly, we could think of the loan restarting at this moment only now as a two-year loan at an annual rate of 6%. After another year, once again Bildad owes Peleg $212 and makes a payment of $12 to reduce the outstanding loan balance to $200 once more.  The last year is slightly different, though not in how the interest accrues. Once more the loan balance grows from $200 to $212. Bildad now owes that full amount since the agreement was that the loan would be fully paid off after three years. It is still correct to think of this payment as made up of $12 of interest and the remaining $200 as the original loan amount.    Before we move on to yet another form of loan repayment, we should compare the two situations we have seen thus far, in and in . Specifically, let us consider how much money Bildad paid to Peleg in total under each of these payment schemes.  In Bildad paid $238.20 at the end of the process and no other payments. Bildad, thus, paid back $38.20 beyond the amount he received at the beginning of the process. But in the second payment scheme, in , Bildad paid $12, then $12 more, then $212. This is a total of $236 repaid to Peleg. How are we to make sense of this if, in each case, a 6% annual rate of interest was in effect?  Perhaps you have an intuition: if we take the lens on interest which views it as the price paid by the borrower for control of the money in question, then in this case Bildad, in the second case, returned control of some of the money earlier in the process. So since Peleg gains control of $12 after one year and another $12 after two years, then the total price to Bildad for use of the original $200 drops to a total of $36 rather than the $38.20 he had to pay under the original scheme. We call this number the total interest or total interest paid and it is always the difference found by summing all cash payments and then subtracting from that sum the original loan amount.  We can also make sense of the difference between the two amounts of total interest in this case by viewing through the lens of risk. By receiving some of the repayment money before the end of the loan term, Peleg has slightly reduced risk. Think of it as a reduction in risk of total loss. Since this payment scheme is slightly less risky for Peleg, Bildad can pay slightly less overall for the chance to use the loan money.  The other thing that is made more clear by consideration of this scheme for repaying a loan is this: it might be quite a challenge to have the cash on hand for the large payment at the end of this process. It is helpful to have repaid some amount along the way to help reduce the final payment and reduce the total payment as well. But once we have begun to consider alternative ways to repay a loan under the logic of interest that we have described here, it is worth considering just how creative we might attempt to be.  In particular, from the point of view of the borrower, why should the intermediate payments be so small that they only cover the interest accrued? Perhaps it would make sense for Bildad to pay not just the $12, but some extra amount to reduce the outstanding loan balance as well.   Bildad Repaying the Loan with a Little Extra Each Time   Suppose Bildad and Peleg change the loan agreement yet again. The loan will still be for $200. The annual interest rate will remain 6%, as will the agreement that payments should happen at the end of the first, second, and third years. Suppose Bildad suggests that the payments at the end of the first and second years should be $40. Then what should the final payment be and how much total interest will Bildad have paid?    The final payment will be $150.86.    If Bildad paid $40 at the end of the first year, then $12 of that would pay the interest that had accrued while the other $28 would reduce the original loan amount. This would have the additional benefit that now, as of that moment, Bildad would only owe Peleg $172, since . This, in turn, would mean that the 6% annual rate would create a smaller amount of interest when the end of the second year arrived. Bildad would only owe dollars in interest at the end of the second year, which, combined with the previous year s loan balance of $172 would mean a total of $182.32. Another way to see this same perspective is: .  At the end of the second year, then, when Bildad makes his payment of $40, the amount he owes will drop from $182.32 to $142.32. If we wish to think about how his $40 payment was divided, $10.32 of it went to cover the new interest from that year, with the other $29.68 coming off the (previous) balance of once the $172.  What happens to finish the process? Once again, over the course of this last year, the loan balance increases according to the 6% annual interest rate. So at the end of the process, after three years, the final amount owed will be which rounds to the nearest cent as $150.86. This is the amount of the final payment to Peleg. $8.54 of this final payment is for interest.  There are two ways to compute the total interest paid. First, we can simply sum the total payments and subtract the original loan amount. This us usually the easiest way to find total interest paid. In this case, the total payments are . Thus, the total interest paid is dollars. Equivalently, since we have already gone to the trouble of noting how much of each payment went to interest, we could add up those portions attributable to interest along the way. It should give us the same answer. And, indeed, does indeed give us the same amount of total interest. Notice also that this amount is smaller than the amounts of total interest paid in and . This should agree with your intuition, since this sequence of payments returns still more of the loaned money to the control of Peleg earlier in the process, meaning Bildad can logically pay a smaller total price (for reasons of risk reduction for Peleg or for reasons of increased earlier control of cash for Peleg).    Before we move on to develop the approach to level-payment loan repayment schemes, we need to build up a little more theory around the interaction between money and time under the logic of some fixed interest rate.   "
},
{
  "id": "sec-loans-2-2",
  "level": "2",
  "url": "sec-loans.html#sec-loans-2-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "borrower lender "
},
{
  "id": "subsec-single-payment-4",
  "level": "2",
  "url": "sec-loans.html#subsec-single-payment-4",
  "type": "Remark",
  "number": "8.2.1",
  "title": "",
  "body": " Just think how much ideological effort has gone into getting us all to think about the bank as serving the customer when in fact it is receiving a loan from us. Once you begin thinking carefully about these processes it becomes impossible to ignore how much shaping of our thought has taken place down through the years.  "
},
{
  "id": "ex-single-payment-loan",
  "level": "2",
  "url": "sec-loans.html#ex-single-payment-loan",
  "type": "Example",
  "number": "8.2.2",
  "title": "A Loan under Compound Interest with Single Repayment.",
  "body": " A Loan under Compound Interest with Single Repayment   Bildad hates to borrow money, but he really needs a new sail for his whaling ship. He can get one and get it fitted to his ship for $200. His colleague Peleg agrees to loan the $200, to be repaid after three years when the ship returns with its valuable cargo. Considering the risk involved the pair agree that an interest rate of 6%, compounded once at the end of each year, seems fair. How much money will Bildad pay Peleg in three years to satisfy the requirements of the loan?    Bildad will pay Peleg $238.20.    Recall what we said about changing perspectives: We are really asking how much Peleg will have in a savings account after three years if he is receiving a compound interest payment of 6% at the end of each year. The deposit is the amount paid to Bildad, $200. The number of interest periods is three, since the interest is charged each year. Thus, .  So, using our formula in this new context we get:    "
},
{
  "id": "ex-interest-only-loan",
  "level": "2",
  "url": "sec-loans.html#ex-interest-only-loan",
  "type": "Example",
  "number": "8.2.3",
  "title": "Interest-Only Payments on a Loan.",
  "body": " Interest-Only Payments on a Loan   Bildad has borrowed $200 and agreed to pay the 6% annual interest at the end of each year as well as the full amount at the end of the loan, after three years. What payments are made by Bildad to Peleg and when does he make them?    Bildad pays $12 after one year, $12 after two years, and $212 after three years.    At 6% per year, Bildad will owe Peleg how much at the end of the first year? We can use the usual formula: Note the third step in our arithmetic: . Here we can see an important distinction: there is the original loan amount, $200, and the interest amount at that moment in time, $12. As we move deeper into examination of loans, we will need to pay close attention to this sort of distinction. The point is that in this payment scheme, Bildad makes a payment of $12 which reduces the amount he owes, at that moment, to the original $200. The interest then begins growing once more. We will often say that the interest accrues .  Interestingly, we could think of the loan restarting at this moment only now as a two-year loan at an annual rate of 6%. After another year, once again Bildad owes Peleg $212 and makes a payment of $12 to reduce the outstanding loan balance to $200 once more.  The last year is slightly different, though not in how the interest accrues. Once more the loan balance grows from $200 to $212. Bildad now owes that full amount since the agreement was that the loan would be fully paid off after three years. It is still correct to think of this payment as made up of $12 of interest and the remaining $200 as the original loan amount.   "
},
{
  "id": "subsec-interest-payment-8",
  "level": "2",
  "url": "sec-loans.html#subsec-interest-payment-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "total interest total interest paid "
},
{
  "id": "ex-loan-many-payments",
  "level": "2",
  "url": "sec-loans.html#ex-loan-many-payments",
  "type": "Example",
  "number": "8.2.4",
  "title": "Bildad Repaying the Loan with a Little Extra Each Time.",
  "body": " Bildad Repaying the Loan with a Little Extra Each Time   Suppose Bildad and Peleg change the loan agreement yet again. The loan will still be for $200. The annual interest rate will remain 6%, as will the agreement that payments should happen at the end of the first, second, and third years. Suppose Bildad suggests that the payments at the end of the first and second years should be $40. Then what should the final payment be and how much total interest will Bildad have paid?    The final payment will be $150.86.    If Bildad paid $40 at the end of the first year, then $12 of that would pay the interest that had accrued while the other $28 would reduce the original loan amount. This would have the additional benefit that now, as of that moment, Bildad would only owe Peleg $172, since . This, in turn, would mean that the 6% annual rate would create a smaller amount of interest when the end of the second year arrived. Bildad would only owe dollars in interest at the end of the second year, which, combined with the previous year s loan balance of $172 would mean a total of $182.32. Another way to see this same perspective is: .  At the end of the second year, then, when Bildad makes his payment of $40, the amount he owes will drop from $182.32 to $142.32. If we wish to think about how his $40 payment was divided, $10.32 of it went to cover the new interest from that year, with the other $29.68 coming off the (previous) balance of once the $172.  What happens to finish the process? Once again, over the course of this last year, the loan balance increases according to the 6% annual interest rate. So at the end of the process, after three years, the final amount owed will be which rounds to the nearest cent as $150.86. This is the amount of the final payment to Peleg. $8.54 of this final payment is for interest.  There are two ways to compute the total interest paid. First, we can simply sum the total payments and subtract the original loan amount. This us usually the easiest way to find total interest paid. In this case, the total payments are . Thus, the total interest paid is dollars. Equivalently, since we have already gone to the trouble of noting how much of each payment went to interest, we could add up those portions attributable to interest along the way. It should give us the same answer. And, indeed, does indeed give us the same amount of total interest. Notice also that this amount is smaller than the amounts of total interest paid in and . This should agree with your intuition, since this sequence of payments returns still more of the loaned money to the control of Peleg earlier in the process, meaning Bildad can logically pay a smaller total price (for reasons of risk reduction for Peleg or for reasons of increased earlier control of cash for Peleg).   "
},
{
  "id": "sec-time-value",
  "level": "1",
  "url": "sec-time-value.html",
  "type": "Section",
  "number": "8.3",
  "title": "The Time Value of Money",
  "body": " The Time Value of Money  Before we leave the topic of money and interest and the systems within which we are enmeshed, let us gather the ideas into a sort of coherent approach. The fact that the entire structure is formed by human habit and choice need not prevent us from thinking through how its logic can be extended into more ornate systems of payments. If we can understand this, we can understand a whole variety of financial tools.  To keep things simple, throughout this section we will carry out our analysis in somewhat generic terms, where interest is compounded per time period. The most common such periods would be year or month. Most of our examples will be presented in terms of years.  The fundamental question that drives the entire logic of the following tools is this: How valuable is it, right now, to have the right to receive some fixed amount of money at a fixed moment in the future? A more specific version of this question: how much should you pay, now, to receive $100 in one year?  The answer depends on an interest rate! We seek a system, as we have discussed previously, that has a certain internal logic to it. This is not just some idealistic wish: in a financial system that fails to fit together with this sort of logic, there will be available certain no-risk arrangements of payments with positive value, and this is viewed as a sort of inefficiency in the system. Such a no-risk way to make money is called an arbitrage opportunity and they tend not to last long in the real financial\/economic system. (There are whole arrays of computers whose sole mission in life is to spot such opportunities and automatically invest in them as swiftly and effectively as possible before they dissappear.) When we assume a certain interest rate, we can then discuss the present value of some future cash flow or set of cash flows. We call this assumed interest rate the risk-free rate . (Our analysis in this text will only ever assume a single such rate. There is a whole fascinating world to explore once one allows for the more realistic situation of different rates available over different amounts of time. But this is well beyond our set of concerns in this text.)  So: if we assume that the risk-free interest rate is an annual effective interest rate of 5%, how much should we pay right now to receive $100 in a year? The answer should look very familiar! This is the same old question from earlier in this text, only slightly disguised. We are asking how much should be invested, right now, so that it will grow to $100 at the end of the year. So using  with and we find: This simplifies to: So we conclude that we should invest: which rounds to $95.24. But let us restate the key idea here: The present value of a future cash payment is the amount that, if invested now at the risk-free rate, would grow under compound interest to equal that future cash payment at that future time. So in this case the present value of $100 is $95.24, when we assume a risk-free interest rate of 5% annual effective.  To be clear: this rationale applies for all time intervals. So we can say that the value of a $100 payment in five years under 5% annual effective interest is: Thus, the present value of $100 received in five years is $78.35 when we assume a risk-free interest rate of 5% annual effective.  There is one more very helpful fact about present values: because we are generating them from a coherent set of assumptions, grounded in mathematics, we can combine them easily as well using arithmetic.    Assuming 5% annual compound interest, what is the present value of the right to be paid $100 in one year and another $100 in five years?    The present value is $173.59.         The true power of this perspective on understanding the value of cash flows is this: we need not be limited by only the present value. In fact, by thinking of this logic carefully, we can shift our perspective, as needed, to find the value of series of cash flows at any point in time. It is true that, for the topics treated here, we can resolve most of our questions in the present, using present value, which is the value of the cash flows at time . But if judging the value of a cash flow at a different point in time is nothing more than multiplying or dividing by the appropriate version of then we have some true flexibility.    The value of a cash flow of dollars arriving at time , where is measured in the natural unit of the interest period used for the risk-free effective interest rate , can be determined for any other time . The value at , , is Note that this formula works if is before , or if is after , and even if .    More informally, this means that, once we have agreed upon a risk-free per-period interest rate to use in our analysis, we can view the value of money, moving through time, by multiplying or dividing by factors of .   Value of a Cash Flow Units of Time Later  A cash flow has value when moved time periods into the future. Multiplication by factors of moves the value forward in time.    Value of a Cash Flow Units of Time Earlier  A cash flow has value moved time periods into the past. Division by factors of moves the value backward in time.     Let s solidify this idea with an example:   Values at Various Times   For the following questions, use an annual risk-free effective interest rate of .   What is the value two years from now of a payment of $100 five years from now?    What is the value in ten years of a payment of $100 in three years?    What is the value in five years of a payment of $100 in three years and a payment of $100 in ten years?          $88.90    $131.59    $190.35          There are multiple ways for us to understand this. Perhaps the most useful for building intuition is this: we can think about finding the present value (that is, the value) of the payment, and then take that present value and move it forward to the target time. In other words we can think of selling the payment at right now, then taking that cash in the present and investing it at the risk-free rate for two years until . The present value of the payment is: When this is then allowed to grow for two years at 4% annual compound interest it grows to: We can also see that we get the same result by thinking of the process as moving through time. The $100 at five years, must travel backwards by three years to time . To travel backwards, we divide by a power of and the appropriate power is given by how many time periods we are traveling in the backwards direction. In this case, that is three years. Thus: A final way to find this numerical value is simply to insert the appropriate values into the equation in .    This is perhaps a little more straightforward. Indeed, this is a question we could have answered much earlier in this chapter, simply by recognizing that this is $100 sitting in an account paying 4% compound interest for seven interest periods. We somewhat naturally place ourselves at that moment in time when the deposit is made. It is worth emphasizing, though, that this is what we are doing. We need to feel more comfortable moving ourselves to different temporal perspectives, specifically by telling ourselves, we want to view this from or from .  So one solution is just to write:   It is worth continuing to build our intuition, though. One other perspective that leads us to the same answer: first, find the present value of $100 by moving it back to the present, which is back three years, by dividing by , then moving that present value forward by ten years by multiplying by . This results in the same numerical value.  The final perspective, of course, is simply to insert the appropriate values of , and into .    The important principle here is that, as with present value, we can take the individual point of view on each of these payments and simply add them together at that moment in time.  So the value of the payment in three years is while the value of the payment in ten years is and when we add those we get $190.35.  Finally, another perspective would be to bring everything back to present value, like so: Then we project that present value forward by five years by multiplying by which gives us: which then simplifies to:        Finally, because so many of our later applications involve a large number of equal cash payments repeated at regular intervals, we will benefit from understanding one more formula. We wish to be able to easily compute the present value of future payments of dollars. The payments are made at times .  As so often, we will start with a simple example.   Present Value of Future Payments   Lana tells Sabrina she will pay her $200 at the end of each of the next four years. Sabrina says, Okay, and I will loan you an amount of money now that means you will be paying me 2% annual interest. They shake hands and Lana starts trying to decide which Criterion Collection discs she will buy with the money. But how much can she spend based on what Sabrina just gave her? (She has already decided on Matewan and Portrait of a Lady on Fire at the very least.)    Sabrina gave Lana $761.55.    Since we know that the present value of each payment can be found by dividing by some power of and since we also know that we can simply sum up these present values, the appropriate formula is:     This sort of calculation is not so bad when there are only a few payments. But what about a large, long-term loan? These can routinely have 360 or 480 payments. You presumably do not have the patience (nor should you!) to write out 360 or 480 terms in a sum. Luckily, algebra can save us quite a bit of work.  We can make use of a fact from algebra (which relies upon some rather deep principles from calculus) to make things quite a bit nicer for ourselves. Namely, that the following equation is true as long as :   Perhaps you can see how this helps. We want to know the present value of any number of equal future payments made at consistent intervals. What would the long version of that look like? It would look like this (with our usual variables of for per-period interest rate, for the dollar amount of each payment, and for the total number of payments): This might not look so promising. But notice that every term has a factor of and if we factor this out from each term we get: Which is only a small step from: That portion inside the parentheses now looks promising! As long as , we can rewrite it using with and and we get: If we then distribute the denominator and simplify the numerator we get: which then simplifies to: The most useful form of this formula is: We will build some quite useful future formulas from this relationship. It will be especially useful in our analysis of loans and their amortization.   Present Value of Many Future Payments   The Wild Heart Credit Union has agreed to loan money to Clarice at a 4% APR compounded monthly. Clarice will make monthly payments of $1200 for the next 30 years. What is the present value of these future payments which begin one month from now. This present value will constitute the principal of the loan, also often called the loan amount .    $251,353.49    The first potential pitfall here is the interest rate. Since it is given to us as a monthly APR, we need to transform it to a monthly effective interest rate. The variable in this formula must always be the effective rate associated with the interval of time between payments. So, our effective rate can be found by . Monthly payments for 30 years means total payments. Finally, the payments are $1200 each, which means . So when we plug all that into , we get: which means: So the loan amount that Clarice has to use, now, in the present, is $251,353.49.    The formula allows us to understand the present value of large numbers of future payments, as long as the payments are equally spaced and the effective interest rate per period remains constant throughout the life of the process. In fact, even if some payments are missed or if the interest rate changes, we can, with some cleverness, still carry out this sort of analysis. But for now we are ready to move on to explore loans.        "
},
{
  "id": "sec-time-value-5",
  "level": "2",
  "url": "sec-time-value.html#sec-time-value-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "arbitrage opportunity present value risk-free rate "
},
{
  "id": "sec-time-value-9",
  "level": "2",
  "url": "sec-time-value.html#sec-time-value-9",
  "type": "Example",
  "number": "8.3.1",
  "title": "",
  "body": "  Assuming 5% annual compound interest, what is the present value of the right to be paid $100 in one year and another $100 in five years?    The present value is $173.59.        "
},
{
  "id": "principle-time-value-of-money",
  "level": "2",
  "url": "sec-time-value.html#principle-time-value-of-money",
  "type": "Principle",
  "number": "8.3.2",
  "title": "",
  "body": "  The value of a cash flow of dollars arriving at time , where is measured in the natural unit of the interest period used for the risk-free effective interest rate , can be determined for any other time . The value at , , is Note that this formula works if is before , or if is after , and even if .   "
},
{
  "id": "sec-time-value-14",
  "level": "2",
  "url": "sec-time-value.html#sec-time-value-14",
  "type": "Example",
  "number": "8.3.3",
  "title": "Values at Various Times.",
  "body": " Values at Various Times   For the following questions, use an annual risk-free effective interest rate of .   What is the value two years from now of a payment of $100 five years from now?    What is the value in ten years of a payment of $100 in three years?    What is the value in five years of a payment of $100 in three years and a payment of $100 in ten years?          $88.90    $131.59    $190.35          There are multiple ways for us to understand this. Perhaps the most useful for building intuition is this: we can think about finding the present value (that is, the value) of the payment, and then take that present value and move it forward to the target time. In other words we can think of selling the payment at right now, then taking that cash in the present and investing it at the risk-free rate for two years until . The present value of the payment is: When this is then allowed to grow for two years at 4% annual compound interest it grows to: We can also see that we get the same result by thinking of the process as moving through time. The $100 at five years, must travel backwards by three years to time . To travel backwards, we divide by a power of and the appropriate power is given by how many time periods we are traveling in the backwards direction. In this case, that is three years. Thus: A final way to find this numerical value is simply to insert the appropriate values into the equation in .    This is perhaps a little more straightforward. Indeed, this is a question we could have answered much earlier in this chapter, simply by recognizing that this is $100 sitting in an account paying 4% compound interest for seven interest periods. We somewhat naturally place ourselves at that moment in time when the deposit is made. It is worth emphasizing, though, that this is what we are doing. We need to feel more comfortable moving ourselves to different temporal perspectives, specifically by telling ourselves, we want to view this from or from .  So one solution is just to write:   It is worth continuing to build our intuition, though. One other perspective that leads us to the same answer: first, find the present value of $100 by moving it back to the present, which is back three years, by dividing by , then moving that present value forward by ten years by multiplying by . This results in the same numerical value.  The final perspective, of course, is simply to insert the appropriate values of , and into .    The important principle here is that, as with present value, we can take the individual point of view on each of these payments and simply add them together at that moment in time.  So the value of the payment in three years is while the value of the payment in ten years is and when we add those we get $190.35.  Finally, another perspective would be to bring everything back to present value, like so: Then we project that present value forward by five years by multiplying by which gives us: which then simplifies to:       "
},
{
  "id": "ex-pv-annuity",
  "level": "2",
  "url": "sec-time-value.html#ex-pv-annuity",
  "type": "Example",
  "number": "8.3.4",
  "title": "Present Value of <span class=\"process-math\">\\(4\\)<\/span> Future Payments.",
  "body": " Present Value of Future Payments   Lana tells Sabrina she will pay her $200 at the end of each of the next four years. Sabrina says, Okay, and I will loan you an amount of money now that means you will be paying me 2% annual interest. They shake hands and Lana starts trying to decide which Criterion Collection discs she will buy with the money. But how much can she spend based on what Sabrina just gave her? (She has already decided on Matewan and Portrait of a Lady on Fire at the very least.)    Sabrina gave Lana $761.55.    Since we know that the present value of each payment can be found by dividing by some power of and since we also know that we can simply sum up these present values, the appropriate formula is:    "
},
{
  "id": "ex-pv-many-future-payments",
  "level": "2",
  "url": "sec-time-value.html#ex-pv-many-future-payments",
  "type": "Example",
  "number": "8.3.5",
  "title": "Present Value of Many Future Payments.",
  "body": " Present Value of Many Future Payments   The Wild Heart Credit Union has agreed to loan money to Clarice at a 4% APR compounded monthly. Clarice will make monthly payments of $1200 for the next 30 years. What is the present value of these future payments which begin one month from now. This present value will constitute the principal of the loan, also often called the loan amount .    $251,353.49    The first potential pitfall here is the interest rate. Since it is given to us as a monthly APR, we need to transform it to a monthly effective interest rate. The variable in this formula must always be the effective rate associated with the interval of time between payments. So, our effective rate can be found by . Monthly payments for 30 years means total payments. Finally, the payments are $1200 each, which means . So when we plug all that into , we get: which means: So the loan amount that Clarice has to use, now, in the present, is $251,353.49.   "
},
{
  "id": "exercises-time-value-money-1",
  "level": "2",
  "url": "sec-time-value.html#exercises-time-value-money-1",
  "type": "Exercise",
  "number": "8.3.1",
  "title": "",
  "body": " "
},
{
  "id": "exercises-time-value-money-2",
  "level": "2",
  "url": "sec-time-value.html#exercises-time-value-money-2",
  "type": "Exercise",
  "number": "8.3.2",
  "title": "",
  "body": " "
},
{
  "id": "sec-amortized-loans",
  "level": "1",
  "url": "sec-amortized-loans.html",
  "type": "Section",
  "number": "8.4",
  "title": "Amortized Loans",
  "body": " Amortized Loans   In we learned about making interest payments in such a way that we could then make a final interest payment plus the originally loaned amount at the end of the process. This might be reasonable in some situations, but depending on the original loan amount, might be rather unreasonable. For example, if one were to use a loan to buy a house for $700,000 (which is below the median sale price and below the median asking price in Seattle in 2025, according to Zillow) one would have to plan rather carefully to make sure one was able to make a payment of $700,000 (plus an interest payment!) at the end of the loan period. Most people do not have this amount sitting around in their savings account. Further, such a large payment at the very end of the process makes the loan agreement more risky in the eyes of the granter of the loan. (What happens if the borrower refuses or cannot pay that extremely large last payment?)  With this in mind, what is more usual is to spread out the intermittent payments so that they are all the same amount, or at least as close the same amount as is possible. It turns out that the fact that all payments must be rounded to the nearest cent will have some effect on our quest for every payment to be exactly the same. (Why might this be?)    Level Payment Loans  We will balance two important goals for ourselves in this section. First, we wish to learn how to construct a loan. That is, we will establish how to set up a series of future payments, from borrower to creditor, that will have equal present value to the loan amount that will be given to the borrower in the present. Simply: borrower gets money now, what money does the borrower pay in the future? Naturally, this will depend upon how many future payments there are, how frequently those future payments will occur, and what effective interest rate, per payment period, is in effect.  The number of ways a loan could be repayed is essentially infinite, dependent only upon how creatively the borrower and creditor wish to be in agreeing to the exchange of payments. Note, also, that these two parties need not even ever mention an interest rate. They could agree to the payments and simply shake hands and move on. (It is true that once those payments have been agreed to there is some implied interest rate (or, weirdly, possibly more than one!) that goes along with the loan, but these sorts of calculations, at least from scratch, are beyond the scope of this text.)   A Loan Between Friends   Agnes has a chance to make a short film but needs another $1000. Her friend Jean-Luc can spare the money now, and wants to be repaid in three payments: $333.33 at the end of the first year, $333.33 at the end of the second year, and $333.34 at the end of the third year. What interest rate is Jean-Luc charging Agnes?    The interest rate is 0%. They are friends, after all.    We can see the interest rate must be 0% precisely because the amount she repays is exactly equal to the loan amount. Notice that, though we will often seek to keep the payments all of equal size, even for a short-term loan like this, it will not always be possible. This is because we must round to the nearest cent.    More usually, there is a positive interest rate associated with a loan. Let us consider a simple one.   A Loan with Four Payments   Werner needs $2000 to finish his documentary. Lotte is a more established filmmaker and agrees to loan the money at only 1% annual interest. The loan is to be repaid over four years and four payments, at the end of each year. The payments are to be as equal as possible.  What should the four payments be?    Werner should pay $512.56 for the first three years. The final payment should be $512.57. (Note: an alternative would be $512.57 for the first three years, followed by a final payment of $512.54.)    We must solve for in the following equation: This may look slightly unpleasant, until one realizes that the can be factored out of each term on the left: Now we compute that number inside the parentheses (and you will want to keep a lot of digits, generally, in such cases) as 3.901965552. (This is the default number of digits that a spreadsheet program and many calculators will return.) and thus: So the level payment rounds to $512.56.  There is a slight complication here, though. When we check the present value of these payments, what happens? and thus: This rounds to $1999.99. How do we correct for this? By making an adjustment to the final payment. If we increase it by a single cent we find: and thus: Now the loan has been set up in such a way that it matches the conditions set out at the start. The alternative payment scheme suggested above can be similiarly justified, which is left to the reader.    The unequal final payment, even on this loan with a limited number of payments, is an important thing to consider. It turns out that because the monetary system has the cent as its lowest denomination, every payment must be rounded to the nearest cent. This rounding, once it has occurred over some number of payments, has a cumulative effect that must be accounted for. The most usual way to account for this is by making the final payment either larger, which is called a balloon payment , or smaller, which is called a drop payment . You can probably when each will occur. If the payments along the way were rounded down, then it is likely that a balloon payment will be needed. On the other hand, if they were rounded up along the way, a drop payment will suffice to fully retire the debt on the original loan amount (which, remember, is also called the principal).  The overarching principle remains consistent: we are seeking payments, as level as possible, that will have a present value that is equal, to the nearest cent, to the original loan amount.  The usual approach, in this case, is to find the level payment using the present value formula, which can be set up in a general way. (We solved it for this payment in but we can generalize what we did there.)  Since  can, in this context, be understood as an equation where the present value is the loan amount: Now we may solve for , keeping in mind that because we will be rounding to the nearest cent, it will only tell us the correct payment for all but the last payment. (Remember, the last payment usually needs to be adjusted, up or down, to allow the debt to be retired exactly with the last payment.)  First we note that can be viewed as multiplied by the rest of the formula: Then we can divide both sides by that large complicated fraction which leaves the level payment alone (once we also swap the sides of the equation for easier reading): This can be simplified if one recalls algebraic rules about dividing by a fraction: Once the majority of the level payments have been computed in this way, the final payment can be computed by making sure that the present value (that is, for ) of all the payments, including the last one, equals the original loan amount.          Outstanding Loan Balance During the Loan Term  When we speak of the amortization of a loan, this refers to our ability to discern, throughout the process of repaying the loan, the current state of how much is owed, and, based on this, how each payment is split into one portion that covers the newly accrued interest and another portion that reduces the original amount owed. In some ways, this might seem to be merely additional bookkeeping without much purpose. After all, once the two parties have agreed upon a repayment scheme, what else is there to know?  But of course, situations can change. What happens if the buyers who are living in the house must move to another city? Then the house will often need to be sold. If the house is sold for $700,000 and the buyers used a loan to purchase the home for $600,000 four years ago, what should happen? The buyers have been making payments and, in usual cases, those payments will have consistently exceeded what they owed in interest, so the original amount they owe to the bank should now be less than $600,000. But how much less?  In simplest terms, and leaving aside the infamous closing costs (which can be accounted for later, once we have understood the basics) the original buyers, who are now selling the home for $700,000, will take some of that $700,000 to pay off their remaining debt to the bank. The rest, beyond that amount, they get to keep. Often they will need this money to put forward toward their next house, but the money is theirs to use how they see fit.  We are left, then, with the question of how to determine how much of the house is owned by the bank and how much is owned by the buyers at any moment along the way. Well, perhaps not at any moment. We will focus on determining what the outstanding loan balance is in the instant just after a payment has been made.  There are two ways we can determine the current outstanding loan balance. Though one will usually be easier to compute than the other, the ability to understand the rational basis for each, within this overarching system of credit and debt, will help to solidify our intuition about the system.    The outstanding loan balance (prospective version) just after the th payment is defined to be the present value of the remaining payments, under the effective per period interest rate of the original loan agreement. Thus if the level payments are dollars, the last payment is , the total number of payments is , and the per-period interest rate is , then the outstanding loan balance is:     This is called the prospective version because it is looking forward at the future payments. Now, this could be quite a tedious computation, if not for the fact that we derived and understood . Indeed, the computation shown in serves as an excellent first example of computing an outstanding loan balance in this way. After all, the original loan amount, or principal, is also always the first outstanding loan balance.  But perhaps you have already noticed a slight problem here. The formula we use for the present value of a large number of future payments relies upon all of those payments being exactly equal. Yet we have seen that even in relatively short-term loans, we quickly arrive at a situation where the final payment has to be adjusted up or down to fully retire the debt. There are ways to adjust for this, but they can be somewhat algebraically and conceptually complex.  We can avoid this complexity by using the retrospective (that is, looking backwards ) version of outstanding loan balance.    The outstanding loan balance (retrospective version) just after the th payment, can be found by computing the present value of all payments made so far, subtracting this present value from the original loan amount, and then computing the value of this difference under the effective per period interest rate of the original loan agreement. Thus if the payments are dollars, the per-period interest rate is , and the original loan amount is then the outstanding loan balance is:       One last way of thinking of the retrospective version of the outstanding loan balance is as follows. This way of computing gives an equivalent amount as the one given in but some may find this way of thinking of the computation as more intuitive. The intuition here is the following: Take the original loan amount, think about how it would have grown, absent any payments, in the time so far. This is the amount that would be owed at time if no payments had been made. But they have been made! So how do we give credit for those payments? We find their present value at using our standard present value formula, , and then we move this forward in time to . This number can then be subtracted from the moved-forward value of the original loan amount.   Once this perspective has been unlocked, this ability to say, coherently, in touch with all the particulars of the financial agreement, how much is owed at any point in the process, we can answer all sorts of other questions. We can, for example, determine just how much of each payment is going towards interest and how much towards the principal. This can be interesting from a bookkeeping perspective and does, in the USA, sometimes have tax implications. But our primary interest in being able to find the outstanding loan balance was to be able to asnwer questions about how to adjudicate questions of who owns how much of the asset in the in-between time when the loan is not fully paid off.  We will explore these questions in the next section.    How and Why to Refinance a Loan  We will approach the final question around loans with a two-stage approach. First, we will establish how to make sense of a situation where the underlying asset (usually a house) is sold while the loan is still being paid off. The reason, again, why this can be a somewhat complicated situation is that at this moment part of the house belongs to the person paying off the loan and part of the house belongs to the bank. (We are leaving aside a detailed analysis of the underlying legal framework to keep the discussion of the financial aspect as clear as possible.)  The good news is that understanding this situation only relies upon careful deployment of the ideas we have already developed. So let us begin with an example:   Selling a House During the Loan Term   Amanda and Naomi bought their home over nine years ago using a 30-year $400,000 loan from Fedal Credit Union. The APR for their loan is 5% compounded monthly. They are making monthly payments of $2,147.29. Their final payment will be $2,144.37. If they sell the house for $500,000 just after their 111th payment, how much of that money must they pay to the bank to pay off their loan and how much are they left with? (There are various legal and processing fees usually called closing costs but we will ignore them for now.)    They must pay $332,345.85 to the bank and have $167,654.15 remaining afterwards.    The whole question hinges on how much of the loan remains to be paid, that is, on the outstanding loan balance just after the 111th payment. We can compute that using either or . From the description of the loan in the problem we know that there will be total payments. The payment amounts will usually be and the last payment will be . The original loan amount is . Finally, the per-interval effective interest rate is and we know we are looking for the outstanding loan balance just after the 111th payment, so .  Once those values are provided to either of the outstanding loan balance formulas we find that that balance is $332,345.85.  From here, the last step is simple. They have just received $500,000 and they owe $332,345.85. To find what is left over we need only subtract: So Amanda and Naomi have $167,654.15 available to them, either to put towards their next home or to use for other purposes.    Now that we have a rationale for how to understand a current state of affairs partway through a loan payment process, we are prepared to understand one last key process. Once more, we will discuss this in the specific context of a home loan, but the principles would apply without adjustment to other loans.  We have restricted our exploration of financial matters using the somewhat artificial assumption of a relatively static financial reality. In fact, there are many financial institutions, offering many different sorts of loans or lines of credit. Conditions change over time as well, each economic forecast altering the financial landscape, nudging interest rates up or down.  And when interest rates decrease? That may provide an opportunity for someone currently paying off a loan. If you are paying off a loan with an APR of 5% monthly and find yourself with a chance to borrow money for 4% monthly, there is a chance you can reduce your payments or decrease the number of future payments and pay off your loan early. How? By taking out a new loan at the lower rate. (Because of the previously mentioned closing costs for a loan, it will not be quite so simple as merely comparing the rates. This is why we say there is a chance rather than a certainty of a benefit.)  This all relies upon the work we did in developing our understanding of the outstanding loan balance partway through the process of paying off an amortized loan. Because we can say how much debt remains at any intermediate point along the way of the repayment process, the debtor can be looking around for other loans that might be used to pay off that debt in an advantageous way.  But let us explore this by way of a couple examples.   Refinancing with a Lower Interest Rate: Lowering Payments   Carlos, Jan, and Felix bought a house 11 years ago, and their 40-year loan with monthly payments was for $500,000. They found a rate of 6% compounded monthly. The level payments are $2751.07 with a final drop payment of $2747.49. The Rosethorn Credit Union is offering a monthly APR of 4.5% on monthly-payment loans with term length 30 years or less. The friends wish to refinance their loan by paying off their current loan balance with a new loan at Rosethorn. The new loan will be a 29-year loan to cover the exact outstanding loan balance just after the 132nd payment. What is the loan amount (that is, the outstanding loan balance) for the new loan and what will the new monthly payments be? (Challenge: what would be the drop or balloon payment at the end of the new loan?)    The outstanding loan balance is $453,219.98, which is also the principal for the new loan. The level payments will be $2334.05 (with a final balloon payment of $2335.92). They reduced their monthly payments by over $400.    To find the outstanding loan balance after the 132nd payment we can, in this case, use either or since we have been told the amount of the final payment. (If we only knew the level payments we would have to use the retrospective approach.) By using the variable values , and we can compute the balance using . If we use all of those, plus , we can compute the balance using : $453,219.98.  This will be our new loan amount. As we begin seeking our new level payments, we use with the new rate, term, and loan amount: . This will provide the new monthly payment of $2334.05. The final payment can be found as the amount that will make the present value of it and all the other payments equal to the new loan amount. We can use to find the present value of all but the last payment. That final payment, which we can call , must be valued all the way back at the beginning of this new loan, and for this sort of backward movement through time remember that we divide by powers of . So for us, in this case, the present value of the final payment is: One can then solve for in the following equation to learn the value of the final payment:     The previous example shows the most common use of refinancing a loan. But there are other reasons one might wish to refinance: gaining more money in the present, for example to have money to make home improvements, or to shorten the term for paying off the entire debt.   Refinancing with a Lower Interest Rate: Money for Home Improvement   Carlos, Jan, and Felix have changed their mind about what to do as they refinance their loan. As in their current situation is this: They bought a house 11 years ago, and their 40-year loan with monthly payments was for $500,000. They found a rate of 6% compounded monthly. The level payments are $2751.07 with a final drop payment of $2747.49. The Rosethorn Credit Union is offering a monthly APR of 4.5% on monthly-payment loans with term length 30 years or less. The friends wish to refinance their loan at Rosethorn, keeping their monthly payments the same and also keeping their remaining number of payments the same. How much additional money will they receive now at refinancing, to use to improve their home?    $80,974.33    As in , the outstanding loan balance after 132 payments is $453,219.98. What remains is to determine the present value of the future payments, 347 of them being payments of $2751.07 with a final payment of $2747.49. The last payment arrives months in the future, and is thus worth: which is $746.86 at the instant of refinancing. The value of the rest of the payments, all 347 of them, can be found using . This should yield $533,447.44 and so when combined the loan amount at the inception of this new loan is $534,194.31. When the outstanding loan balance is subtracted from this, to reflect paying off the original loan, the friends are left with $80,974.33 that can be spent on home improvements.     Refinancing with a Lower Interest Rate: End Debt Sooner                "
},
{
  "id": "ex-loan-zero",
  "level": "2",
  "url": "sec-amortized-loans.html#ex-loan-zero",
  "type": "Example",
  "number": "8.4.1",
  "title": "A Loan Between Friends.",
  "body": " A Loan Between Friends   Agnes has a chance to make a short film but needs another $1000. Her friend Jean-Luc can spare the money now, and wants to be repaid in three payments: $333.33 at the end of the first year, $333.33 at the end of the second year, and $333.34 at the end of the third year. What interest rate is Jean-Luc charging Agnes?    The interest rate is 0%. They are friends, after all.    We can see the interest rate must be 0% precisely because the amount she repays is exactly equal to the loan amount. Notice that, though we will often seek to keep the payments all of equal size, even for a short-term loan like this, it will not always be possible. This is because we must round to the nearest cent.   "
},
{
  "id": "ex-loan-with-four-payments",
  "level": "2",
  "url": "sec-amortized-loans.html#ex-loan-with-four-payments",
  "type": "Example",
  "number": "8.4.2",
  "title": "A Loan with Four Payments.",
  "body": " A Loan with Four Payments   Werner needs $2000 to finish his documentary. Lotte is a more established filmmaker and agrees to loan the money at only 1% annual interest. The loan is to be repaid over four years and four payments, at the end of each year. The payments are to be as equal as possible.  What should the four payments be?    Werner should pay $512.56 for the first three years. The final payment should be $512.57. (Note: an alternative would be $512.57 for the first three years, followed by a final payment of $512.54.)    We must solve for in the following equation: This may look slightly unpleasant, until one realizes that the can be factored out of each term on the left: Now we compute that number inside the parentheses (and you will want to keep a lot of digits, generally, in such cases) as 3.901965552. (This is the default number of digits that a spreadsheet program and many calculators will return.) and thus: So the level payment rounds to $512.56.  There is a slight complication here, though. When we check the present value of these payments, what happens? and thus: This rounds to $1999.99. How do we correct for this? By making an adjustment to the final payment. If we increase it by a single cent we find: and thus: Now the loan has been set up in such a way that it matches the conditions set out at the start. The alternative payment scheme suggested above can be similiarly justified, which is left to the reader.   "
},
{
  "id": "subsec-level-payment-loans-7",
  "level": "2",
  "url": "sec-amortized-loans.html#subsec-level-payment-loans-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "balloon payment drop payment "
},
{
  "id": "exercises-level-payment-loans-1",
  "level": "2",
  "url": "sec-amortized-loans.html#exercises-level-payment-loans-1",
  "type": "Exercise",
  "number": "8.4.1.1",
  "title": "",
  "body": " "
},
{
  "id": "exercises-level-payment-loans-2",
  "level": "2",
  "url": "sec-amortized-loans.html#exercises-level-payment-loans-2",
  "type": "Exercise",
  "number": "8.4.1.2",
  "title": "",
  "body": " "
},
{
  "id": "subsec-loan-balance-2",
  "level": "2",
  "url": "sec-amortized-loans.html#subsec-loan-balance-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "amortization "
},
{
  "id": "subsec-loan-balance-5",
  "level": "2",
  "url": "sec-amortized-loans.html#subsec-loan-balance-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "outstanding loan balance "
},
{
  "id": "def-olb-prospective",
  "level": "2",
  "url": "sec-amortized-loans.html#def-olb-prospective",
  "type": "Definition",
  "number": "8.4.3",
  "title": "",
  "body": "  The outstanding loan balance (prospective version) just after the th payment is defined to be the present value of the remaining payments, under the effective per period interest rate of the original loan agreement. Thus if the level payments are dollars, the last payment is , the total number of payments is , and the per-period interest rate is , then the outstanding loan balance is:    "
},
{
  "id": "def-olb-retrospective",
  "level": "2",
  "url": "sec-amortized-loans.html#def-olb-retrospective",
  "type": "Definition",
  "number": "8.4.4",
  "title": "",
  "body": "  The outstanding loan balance (retrospective version) just after the th payment, can be found by computing the present value of all payments made so far, subtracting this present value from the original loan amount, and then computing the value of this difference under the effective per period interest rate of the original loan agreement. Thus if the payments are dollars, the per-period interest rate is , and the original loan amount is then the outstanding loan balance is:    "
},
{
  "id": "ex-sell-house",
  "level": "2",
  "url": "sec-amortized-loans.html#ex-sell-house",
  "type": "Example",
  "number": "8.4.5",
  "title": "Selling a House During the Loan Term.",
  "body": " Selling a House During the Loan Term   Amanda and Naomi bought their home over nine years ago using a 30-year $400,000 loan from Fedal Credit Union. The APR for their loan is 5% compounded monthly. They are making monthly payments of $2,147.29. Their final payment will be $2,144.37. If they sell the house for $500,000 just after their 111th payment, how much of that money must they pay to the bank to pay off their loan and how much are they left with? (There are various legal and processing fees usually called closing costs but we will ignore them for now.)    They must pay $332,345.85 to the bank and have $167,654.15 remaining afterwards.    The whole question hinges on how much of the loan remains to be paid, that is, on the outstanding loan balance just after the 111th payment. We can compute that using either or . From the description of the loan in the problem we know that there will be total payments. The payment amounts will usually be and the last payment will be . The original loan amount is . Finally, the per-interval effective interest rate is and we know we are looking for the outstanding loan balance just after the 111th payment, so .  Once those values are provided to either of the outstanding loan balance formulas we find that that balance is $332,345.85.  From here, the last step is simple. They have just received $500,000 and they owe $332,345.85. To find what is left over we need only subtract: So Amanda and Naomi have $167,654.15 available to them, either to put towards their next home or to use for other purposes.   "
},
{
  "id": "ex-refinance-lower-payments",
  "level": "2",
  "url": "sec-amortized-loans.html#ex-refinance-lower-payments",
  "type": "Example",
  "number": "8.4.6",
  "title": "Refinancing with a Lower Interest Rate: Lowering Payments.",
  "body": " Refinancing with a Lower Interest Rate: Lowering Payments   Carlos, Jan, and Felix bought a house 11 years ago, and their 40-year loan with monthly payments was for $500,000. They found a rate of 6% compounded monthly. The level payments are $2751.07 with a final drop payment of $2747.49. The Rosethorn Credit Union is offering a monthly APR of 4.5% on monthly-payment loans with term length 30 years or less. The friends wish to refinance their loan by paying off their current loan balance with a new loan at Rosethorn. The new loan will be a 29-year loan to cover the exact outstanding loan balance just after the 132nd payment. What is the loan amount (that is, the outstanding loan balance) for the new loan and what will the new monthly payments be? (Challenge: what would be the drop or balloon payment at the end of the new loan?)    The outstanding loan balance is $453,219.98, which is also the principal for the new loan. The level payments will be $2334.05 (with a final balloon payment of $2335.92). They reduced their monthly payments by over $400.    To find the outstanding loan balance after the 132nd payment we can, in this case, use either or since we have been told the amount of the final payment. (If we only knew the level payments we would have to use the retrospective approach.) By using the variable values , and we can compute the balance using . If we use all of those, plus , we can compute the balance using : $453,219.98.  This will be our new loan amount. As we begin seeking our new level payments, we use with the new rate, term, and loan amount: . This will provide the new monthly payment of $2334.05. The final payment can be found as the amount that will make the present value of it and all the other payments equal to the new loan amount. We can use to find the present value of all but the last payment. That final payment, which we can call , must be valued all the way back at the beginning of this new loan, and for this sort of backward movement through time remember that we divide by powers of . So for us, in this case, the present value of the final payment is: One can then solve for in the following equation to learn the value of the final payment:    "
},
{
  "id": "subsec-loan-refinance-12",
  "level": "2",
  "url": "sec-amortized-loans.html#subsec-loan-refinance-12",
  "type": "Example",
  "number": "8.4.7",
  "title": "Refinancing with a Lower Interest Rate: Money for Home Improvement.",
  "body": " Refinancing with a Lower Interest Rate: Money for Home Improvement   Carlos, Jan, and Felix have changed their mind about what to do as they refinance their loan. As in their current situation is this: They bought a house 11 years ago, and their 40-year loan with monthly payments was for $500,000. They found a rate of 6% compounded monthly. The level payments are $2751.07 with a final drop payment of $2747.49. The Rosethorn Credit Union is offering a monthly APR of 4.5% on monthly-payment loans with term length 30 years or less. The friends wish to refinance their loan at Rosethorn, keeping their monthly payments the same and also keeping their remaining number of payments the same. How much additional money will they receive now at refinancing, to use to improve their home?    $80,974.33    As in , the outstanding loan balance after 132 payments is $453,219.98. What remains is to determine the present value of the future payments, 347 of them being payments of $2751.07 with a final payment of $2747.49. The last payment arrives months in the future, and is thus worth: which is $746.86 at the instant of refinancing. The value of the rest of the payments, all 347 of them, can be found using . This should yield $533,447.44 and so when combined the loan amount at the inception of this new loan is $534,194.31. When the outstanding loan balance is subtracted from this, to reflect paying off the original loan, the friends are left with $80,974.33 that can be spent on home improvements.   "
},
{
  "id": "subsec-loan-refinance-13",
  "level": "2",
  "url": "sec-amortized-loans.html#subsec-loan-refinance-13",
  "type": "Example",
  "number": "8.4.8",
  "title": "Refinancing with a Lower Interest Rate: End Debt Sooner.",
  "body": " Refinancing with a Lower Interest Rate: End Debt Sooner              "
},
{
  "id": "sec-historical-introduction",
  "level": "1",
  "url": "sec-historical-introduction.html",
  "type": "Section",
  "number": "9.1",
  "title": "Intersectionality in Context",
  "body": " Intersectionality in Context  HISTORICAL INTRO, CRENSHAW, ETC.  "
},
{
  "id": "sec-gambling-history",
  "level": "1",
  "url": "sec-gambling-history.html",
  "type": "Section",
  "number": "10.1",
  "title": "Fermat and Pascal: Fleeing the Cops",
  "body": " Fermat and Pascal: Fleeing the Cops    "
},
{
  "id": "sec-equally-likely",
  "level": "1",
  "url": "sec-equally-likely.html",
  "type": "Section",
  "number": "10.2",
  "title": "Equally Likely Outcomes",
  "body": " Equally Likely Outcomes  Let us begin with a fairly simple situation and try to understand how our intuition might (possibly) rightly direct us. Suppose five friends want to decide who should pick the next book for their book club. Because they are all too polite to insist, Ali suggests they put their names on five identical slips of paper, put those slips of paper into a container. We will imagine that container as a metal urn out of a gentle respect for mathematical tradition. Ben, Cal, Dani, Eve all agree to this system. In part this is based on their shared intuition that each of them are equally likely to be chosen by this method. This is an important assumption, and is one that we would do well to keep in mind for future situations.   Randomly Selecting One Object From Five   Five names are placed into an urn and well mixed: Ali, Ben, Cal, Dani, Eve. A name will be drawn at random and the person named will pick the next book for book club.   How likely is it that Dani gets to pick the first book?    How likely is it that someone other than Dani gets to pick the first book?    Ben and Eve are known to always want to read horror novels, while the other three prefer science fiction or detective fiction. How likely is it that the book club reads a horror novel next?                            MORE HERE SOON    "
},
{
  "id": "sec-equally-likely-3",
  "level": "2",
  "url": "sec-equally-likely.html#sec-equally-likely-3",
  "type": "Example",
  "number": "10.2.1",
  "title": "Randomly Selecting One Object From Five.",
  "body": " Randomly Selecting One Object From Five   Five names are placed into an urn and well mixed: Ali, Ben, Cal, Dani, Eve. A name will be drawn at random and the person named will pick the next book for book club.   How likely is it that Dani gets to pick the first book?    How likely is it that someone other than Dani gets to pick the first book?    Ben and Eve are known to always want to read horror novels, while the other three prefer science fiction or detective fiction. How likely is it that the book club reads a horror novel next?                            MORE HERE SOON   "
},
{
  "id": "sec-counting-techniques",
  "level": "1",
  "url": "sec-counting-techniques.html",
  "type": "Section",
  "number": "10.3",
  "title": "Counting Techniques",
  "body": " Counting Techniques  "
},
{
  "id": "sec-conditional",
  "level": "1",
  "url": "sec-conditional.html",
  "type": "Section",
  "number": "10.4",
  "title": "Multi-Stage Processes and Probability",
  "body": " Multi-Stage Processes and Probability  MORE HERE SOON  "
},
{
  "id": "ch-marx-models",
  "level": "1",
  "url": "ch-marx-models.html",
  "type": "Chapter",
  "number": "11",
  "title": "Marx and his Mathematical Models",
  "body": " Marx and his Mathematical Models  The brilliant philosophical and economic thinker, Karl Marx, is one of the most influential minds over the last two centuries, especially in our understanding of the current dominant world economic system, capitalism. While it is beyond the scope of this textbook to debate whether Marx was right or not (in itself a strange debate, generally driven by ideology rather than honest desire for truth) instead we will focus on Marx's clever deployment of mathematical models to help drive insight for himself and understanding for others.  Marx was faced with a problem: he saw the dynamic creative potential within capitalism, yet he also clearly saw (in a way that far too many self-interested capital boosters now do not) the enormous violence this economic system visited upon those who performed the vast majority of the hazardous and back-breaking labor within it. In the face of many theorists before and since, Marx sought a mode of analysis that would not only explain the movement of capital and the deployment of labor power, but also might generate insights about instability within the system and long-term tendencies. All of this, he is carrying out very near the birth of capitalism and in the context of its early working out of its principles and practices.  "
},
{
  "id": "ch-statistics-2",
  "level": "1",
  "url": "ch-statistics-2.html",
  "type": "Section",
  "number": "12.1",
  "title": "A Dizzyingly Complex World",
  "body": " A Dizzyingly Complex World  A beautiful reality is that we inhabit a universe that is boundlessly complex, filled with processes and orders that we have only barely begun to understand. One cannot get very far into the scientific world without hearing a lot about statistics, and so we will begin to explore them here.  The key idea for statistics is this: given that our ways of measuring reality are many, and given that many groups of objects or phenomena that we might wish to measure and understand are quite numerous, how can we grasp patterns or tendencies within these groups? As humans, we have a very limited ability to recognize patterns or tendencies from within a huge list of numbers. We simply did not evolve to have intuition for that sort of thing. The field we call statistics is designed precisely to give us methods of summarizing and understanding tendencies within groups of objects.   Suppose we wished to understand a certain variety of penguin inhabiting southerly islands at some point in time. We might wish to undestand the size of the adult penguins. Now, size might be measured in a variety of ways: length, mass, circumference of head, circumference of torso.     "
},
{
  "id": "ch-statistics-2-4",
  "level": "2",
  "url": "ch-statistics-2.html#ch-statistics-2-4",
  "type": "Example",
  "number": "12.1.1",
  "title": "",
  "body": " Suppose we wished to understand a certain variety of penguin inhabiting southerly islands at some point in time. We might wish to undestand the size of the adult penguins. Now, size might be measured in a variety of ways: length, mass, circumference of head, circumference of torso.    "
},
{
  "id": "sec-expected-value",
  "level": "1",
  "url": "sec-expected-value.html",
  "type": "Section",
  "number": "13.1",
  "title": "Expected Value",
  "body": " Expected Value  "
},
{
  "id": "sec-expected-applications",
  "level": "1",
  "url": "sec-expected-applications.html",
  "type": "Section",
  "number": "13.2",
  "title": "Applications of Expected Value",
  "body": " Applications of Expected Value       When is a Game of Chance Fair?    How to Plan for Pooled Risk   "
},
{
  "id": "app-counting",
  "level": "1",
  "url": "app-counting.html",
  "type": "Appendix",
  "number": "A",
  "title": "Counting Techniques",
  "body": " Counting Techniques  TESTING  "
},
{
  "id": "app-set-theory",
  "level": "1",
  "url": "app-set-theory.html",
  "type": "Appendix",
  "number": "B",
  "title": "The Idea of a Set",
  "body": " The Idea of a Set  TESTING  "
},
{
  "id": "backmatter-4",
  "level": "1",
  "url": "backmatter-4.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
