"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Code, Handshake, Rocket, Sparkles, Star } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="large"
      background="floatingGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Child IT-shnik"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Programs", id: "features" },
            { name: "Testimonials", id: "testimonial" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="Education for Tomorrow's Innovators"
          bottomRightText="hello@childitshnik.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="Welcome to Child IT-shnik"
          description="Empowering the next generation of tech innovators through hands-on coding, robotics, and digital creativity programs designed for children ages 7-14."
          tag="Innovation in Education"
          tagIcon={Sparkles}
          background={{ variant: "floatingGradient" }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/a-vibrant-it-classroom-with-diverse-chil-1772709257146-ac3eed30.png"
          imageAlt="IT classroom with students coding"
          mediaAnimation="slide-up"
          testimonials={[
            {
              name: "Emma Johnson",              handle: "Student, Grade 5",              testimonial: "I never thought coding would be this fun! I created my first app and my teacher helped me understand every step.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-a-confident-10-year-old-girl-1772709257401-32087d6a.png?_wi=1",              imageAlt: "Emma Johnson"
            },
            {
              name: "Michael Chen",              handle: "Student, Grade 6",              testimonial: "The robotics class is amazing! Building robots taught me problem-solving skills I use everywhere now.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-a-enthusiastic-12-year-old-b-1772709256460-1c2c7313.png?_wi=1",              imageAlt: "Michael Chen"
            }
          ]}
          buttons={[
            { text: "Enroll Now", href: "#contact" },
            { text: "Learn More", href: "#about" }
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Building future innovators through" },
            { type: "image", src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/a-professional-yet-friendly-it-education-1772709258287-16382d51.png", alt: "Child IT-shnik School" },
            { type: "text", content: "world-class tech education" }
          ]}
          buttons={[
            { text: "Explore Programs", href: "#features" }
          ]}
          useInvertedBackground={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyFour
          title="Our Core Programs"
          description="We offer a comprehensive curriculum designed to develop critical thinking, creativity, and real-world tech skills for young learners."
          tag="Programs"
          tagIcon={Code}
          features={[
            {
              id: "1",              title: "Coding Fundamentals",              author: "Expert Instructors",              description: "Learn Python, JavaScript, and web development through interactive projects. Students build real applications from their first lesson.",              tags: ["Programming", "Ages 7-14"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/a-close-up-of-a-young-student-s-hands-on-1772709256137-3028e169.png",              imageAlt: "Student coding on computer"
            },
            {
              id: "2",              title: "Robotics & Hardware",              author: "STEM Specialists",              description: "Design, build, and program robots. Learn electronics, mechanics, and autonomous systems through hands-on projects.",              tags: ["Robotics", "STEM"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/children-assembling-and-programming-smal-1772709258366-3bd70206.png",              imageAlt: "Students building robots"
            },
            {
              id: "3",              title: "Digital Creativity",              author: "Creative Directors",              description: "Master animation, game development, and digital design. Express yourself through code and creative tools.",              tags: ["Design", "Games"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/a-student-working-on-digital-animation-o-1772709257072-32854102.png",              imageAlt: "Student working on animation"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardSix
          title="Voices of Our Students"
          description="Hear directly from students and parents about their transformative experience at Child IT-shnik."
          tag="Success Stories"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",              name: "Sofia Martinez",              handle: "Grade 5 Student",              testimonial: "I came in not knowing anything about coding, and now I've built my own website! The teachers make it so easy to understand.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-a-confident-10-year-old-girl-1772709257401-32087d6a.png?_wi=2",              imageAlt: "Sofia Martinez"
            },
            {
              id: "2",              name: "David Park",              handle: "Grade 6 Student",              testimonial: "The robotics competition we did was incredible. I learned teamwork and problem-solving that helps in school too.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-a-enthusiastic-12-year-old-b-1772709256460-1c2c7313.png?_wi=2",              imageAlt: "David Park"
            },
            {
              id: "3",              name: "Jessica Ahmed",              handle: "Grade 4 Student",              testimonial: "I love that I get to be creative while learning programming. My game idea actually works!",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-a-bright-9-year-old-girl-wit-1772709256937-8cc7ba88.png",              imageAlt: "Jessica Ahmed"
            },
            {
              id: "4",              name: "Marcus Thompson",              handle: "Grade 7 Student",              testimonial: "This program helped me realize I want to study computer science. The mentors are amazing and truly care about our success.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-a-motivated-11-year-old-boy--1772709256476-1ae29786.png",              imageAlt: "Marcus Thompson"
            },
            {
              id: "5",              name: "Olivia Lee",              handle: "Grade 5 Student",              testimonial: "The best part is making friends who love tech as much as I do. We work together and learn from each other every day.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-an-engaged-13-year-old-girl--1772709257501-c5dd9210.png",              imageAlt: "Olivia Lee"
            },
            {
              id: "6",              name: "Ethan Williams",              handle: "Grade 6 Student",              testimonial: "I've always been curious about how things work. Here I get to explore that curiosity with expert guidance and cool projects.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/portrait-of-a-bright-10-year-old-boy-wit-1772709257467-55b6ebbe.png",              imageAlt: "Ethan Williams"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          speed={40}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Industry Leaders"
          description="Child IT-shnik partners with leading technology companies and educational organizations to deliver world-class programs."
          tag="Partners"
          tagIcon={Handshake}
          names={[
            "Tech Innovation Labs",            "Digital Learning Institute",            "Robotics Academy Alliance",            "Code Education Network",            "STEM Futures",            "Youth Tech Community",            "Programming Excellence",            "Digital Skills Foundation"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get Started"
          title="Ready to Transform Your Child's Future?"
          description="Join Child IT-shnik today and watch your child discover the power of technology. Our expert instructors and supportive community create the perfect environment for learning and growth."
          tagIcon={Rocket}
          background={{ variant: "floatingGradient" }}
          useInvertedBackground={true}
          inputPlaceholder="Enter your email address"
          buttonText="Enroll Today"
          termsText="We respect your privacy. We'll send you information about our programs and never spam you."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Child IT-shnik"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Contact Us", href: "mailto:hello@childitshnik.com" }}
        />
      </div>
    </ThemeProvider>
  );
}