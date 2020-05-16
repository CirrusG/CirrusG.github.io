<link rel="stylesheet" href="../style.css"></link>


# Week 0

---

## Welcome

>Since you upload blogs to Internet, here is not private anymore...

---

Hello my visitors,

I am from China and as an undergraduate student studying in the US currently. A long time along, I wanted to build a personal blog site with an unique domain name for myself, but I feared to express myself in the public environment. Now, I realize expressing is related to language skills. So, this site is born. I will try my best to write in English precisely. And I am still learning how to use this most popular language in the world better. My first language is Chinese, I also thought whether I should writing in Chinese. After much hesitancy, I decide to write in English mainly because the language of my vocabulary about technology is mainly English. Sometimes, I don't know how to express in English, I will try to use Chinese.

Anyway, it is a website about my study record and life.

Best wishes,
Chen

---

## Build

At first, I was worried which design style of blog site I should use. So, I tried to use Hexo framework. I knew it from a Chinese blog site of [yyFish](https://shadowquark.github.io/) because I like its simply design. 

First time, I failed to install Hexo because it is not easy to use. And I only know a little html/css and command. So the huge and complex of Hexo will use many time of me. Later, I met a very simply blog website [Shuhu](https://shuho.kt3k.org/). It is written in markdown and not with many css. For considering of time, I decided to use his style. After all, creating contents in the blog is most important for me. And, I will learn more from my writing.

## Try to use markdown to 'write' pages

HTML is very explicit programming language, but it needs many work to build a complete page. Markdown is a better and easy choice. 
I use Visual Studio Code with plug-in "Markdown Preview Enhanced--Yiyi Wang" to write markdown file. I really like this way to write something because I don't need to consider a lot about formwork of the whole file. 

## Some problem I meet..

Importing css file doesn't work.

After converting to html file, there are some fixed css setting in the html.

```
<link rel="stylesheet" href="file:///c:\Users\user_name\.vscode\extensions\shd101wyy.markdown-preview-enhanced-0.5.3\node_modules\@shd101wyy\mume\dependencies\katex\katex.min.css">
```

It seems that markdown preview css replaces custom css. The source of this problem is possible from converting process.

In the finally, I choose the way that writing content in markdown and copy parts of converted html file to formal html file. 

Later I will find a new way to use markdownToHTML.



