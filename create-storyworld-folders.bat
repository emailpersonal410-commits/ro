@echo off
title Story World Folder Creator
color 0A

echo ============================================
echo        STORY WORLD PROJECT SETUP
echo ============================================
echo.

:: MAIN FOLDERS
mkdir "assets"
mkdir "assets\images"
mkdir "assets\images\stories"
mkdir "assets\icons"

:: ===============================
:: STORY 1
:: ===============================
call :CreateStory "the-last-library"

:: STORY 2
call :CreateStory "the-clock-that-remembered-tomorrow"

:: STORY 3
call :CreateStory "the-memory-architect"

:: STORY 4
call :CreateStory "the-city-beneath-silence"

:: STORY 5
call :CreateStory "the-infinity-code"

:: STORY 6
call :CreateStory "grandma-vs-ai"

:: STORY 7
call :CreateStory "my-neighbor-is-an-alien"

:: STORY 8
call :CreateStory "the-chicken-mayor"

:: STORY 9
call :CreateStory "the-unluckiest-thief"

:: STORY 10
call :CreateStory "accidentally-famous"

:: STORY 11
call :CreateStory "beyond-tomorrow"

:: STORY 12
call :CreateStory "project-ghost-code"

:: STORY 13
call :CreateStory "the-last-programmer"

:: STORY 14
call :CreateStory "digital-dreams"

:: STORY 15
call :CreateStory "the-internet-disappeared"

:: STORY 16
call :CreateStory "second-sunrise"

:: STORY 17
call :CreateStory "never-give-up"

:: STORY 18
call :CreateStory "letter-after-ten-years"

:: STORY 19
call :CreateStory "empty-pockets"

:: STORY 20
call :CreateStory "one-small-act-of-kindness"

echo.
echo ============================================
echo   ALL STORY FOLDERS CREATED SUCCESSFULLY
echo ============================================
pause
exit

:CreateStory

mkdir "assets\images\stories\%~1"

type nul > "assets\images\stories\%~1\cover.jpg"
type nul > "assets\images\stories\%~1\banner.jpg"

type nul > "assets\images\stories\%~1\chapter1.jpg"
type nul > "assets\images\stories\%~1\chapter2.jpg"
type nul > "assets\images\stories\%~1\chapter3.jpg"
type nul > "assets\images\stories\%~1\chapter4.jpg"
type nul > "assets\images\stories\%~1\chapter5.jpg"

goto :eof