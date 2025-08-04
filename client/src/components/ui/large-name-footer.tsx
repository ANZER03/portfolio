"use client";
import { Link } from "wouter";

import { Icons } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import logoAnzer from "@/assets/images/logo-anzer.png";

function Footer() {
  return (
    <footer className="py-12 px-4 md:px-6 bg-background border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="mb-8 md:mb-0 max-w-sm">
            <Link href="/" className="flex items-center gap-2">
              <img 
                src={logoAnzer} 
                alt="Anzer Logo" 
                className="w-8 h-8 object-contain" 
              />
              <h2 className="text-lg font-bold">Anouar Zerrik</h2>
            </Link>

            <p className="mt-4 text-muted-foreground">
              Computer Engineering Master's student specializing in Big Data and Cloud Computing, passionate about data engineering, 
              machine learning, and developing innovative solutions.
            </p>
            
            {/* <div className="mt-4">
              <Link href="https://x.com/compose/tweet?text=I%27ve%20been%20looking%20at%20%40anouarzerrik%27s%20portfolio">
                <Button variant='secondary' className="flex items-center gap-2">
                  Share on
                  <Icons.twitter className="w-4 h-4" />
                </Button>
              </Link>
            </div> */}
            
            <div className="flex space-x-4 mt-6">
              <a href="https://github.com/anouarzerrik" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
                <Icons.gitHub className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/anouarzerrik" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Icons.linkedin className="h-5 w-5" />
              </a>
              <a href="https://x.com/anouarzerrik" className="text-muted-foreground hover:text-primary transition-colors" aria-label="X (Twitter)">
                <Icons.twitter className="h-5 w-5" />
              </a>
            </div>
            
            <p className="text-sm text-muted-foreground mt-5">
              © {new Date().getFullYear()} Anouar Zerrik. All rights reserved.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <h3 className="font-semibold text-lg mb-4">Pages</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Links</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className="text-muted-foreground hover:text-primary transition-colors">
                    Resume
                  </Link>
                </li>
                <li>
                  <Link href="/skills" className="text-muted-foreground hover:text-primary transition-colors">
                    Skills
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Icons.mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <a href="mailto:example@email.com" className="text-muted-foreground hover:text-primary transition-colors">
                    example@email.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Icons.mapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <span className="text-muted-foreground">Morocco</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="w-full flex mt-12 items-center justify-center overflow-hidden">
          <h1 className="text-center text-4xl md:text-6xl lg:text-[12rem] font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-primary to-primary/60 select-none tracking-tighter">
            ANZER
          </h1>
        </div>
      </div>
    </footer>
  );
}

export { Footer }; 