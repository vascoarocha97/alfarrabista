@echo off
title Alfarrabista
cd /d "%~dp0"
python servidor.py
if errorlevel 1 pause
