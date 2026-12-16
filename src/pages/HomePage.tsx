import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Lumi Yoga"
          script="Helsinki"
          labelLeft="Morning Flow"
          labelRight="Restorative Yin"
          marquee={[
            "Morning Flow",
            "Restorative Yin",
            "Private Classes",
            "Helsinki Studio"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/still-life-yoga-equipment_23-2151725258.jpg"
          imageAlt="yoga mats on wooden floor"
          cta={{
            text: "Explore Classes",
            href: "#services"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Quiet Mat Space"
          label="A peaceful sanctuary in Helsinki"
          placeTitle="Helsinki Studio"
          description="Lumi Yoga offers room to move early, unwind deeply, and practice at your pace on Aleksanterinkatu in downtown Helsinki."
          note="Warm studio, calm breath"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-yoga-equipment_23-2151725255.jpg",
              imageAlt: "yoga mats on wooden floor"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/yoga-instructor-performing-raja-bhudjangasana-advanced-exercise_1163-5004.jpg",
              imageAlt: "Yoga instructor performing raja bhudjangasana advanced exercise"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Morning Flow",
              description: "Dynamic movement to energize your body and clear your mind for the day. From €20.",
              imageSrc: "https://img.b2bpic.net/free-photo/old-woman-doing-fitness-exercises_23-2149565532.jpg?_wi=1",
              imageAlt: "instructor assisting student in yoga pose"
            },
            {
              title: "Gentle Yin",
              description: "Floor postures held longer to release joint tension and quiet the mind. From €20.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-woman-holding-yoga-mat_23-2148877036.jpg",
              imageAlt: "woman holding yoga mat near window"
            },
            {
              title: "Private Coaching",
              description: "One-on-one sessions focused on posture alignment and personal goals. From €75.",
              imageSrc: "https://img.b2bpic.net/free-photo/yoga-teacher-helping-woman-with-position_23-2148935639.jpg",
              imageAlt: "teacher assisting student in backbend"
            },
            {
              title: "Restorative Flow",
              description: "Slow postures supported by props to ease stress and restore balance. From €20.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-blonde-woman-sportswear-is-sitting-chair-near-panoramic-windows_1268-17248.jpg",
              imageAlt: "woman sitting on chair by window"
            },
            {
              title: "Beginner Basics",
              description: "Step-by-step introduction to breathwork and essential yoga postures. From €20.",
              imageSrc: "https://img.b2bpic.net/free-photo/old-woman-doing-fitness-exercises_23-2149565532.jpg?_wi=2",
              imageAlt: "instructor assisting student in yoga pose"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/still-life-yoga-equipment_23-2151725259.jpg"
          imageAlt="Still life of yoga equipment"
          cta={{
            text: "Book a class",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="team-framed-portraits" data-webild-section="TeamFramedPortraits" data-webild-section-id="TeamFramedPortraits-1" data-section="team-framed-portraits">
        <TeamFramedPortraits
          title="Guided by experienced hands"
          script="Teachers"
          items={[
            {
              name: "Andre Murphy",
              role: "Flow Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/group-people-performing-stretching-exercise_1170-124.jpg",
              imageAlt: "Group of people performing stretching exercise"
            },
            {
              name: "Holly Bennett",
              role: "Yin Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-wit-prosthetic-leg-doing-yoga_23-2149722234.jpg",
              imageAlt: "Woman wit prosthetic leg doing yoga"
            },
            {
              name: "Owen Ramirez",
              role: "Private Coach",
              imageSrc: "https://img.b2bpic.net/free-photo/women-doing-yoga-mat-full-shot_23-2148935678.jpg",
              imageAlt: "Women doing yoga on mat full shot"
            },
            {
              name: "Caleb Shaw",
              role: "Vinyasa Instructor",
              imageSrc: "https://img.b2bpic.net/free-photo/youg-african-man-redhead-man-making-exercises-gym_171337-13794.jpg",
              imageAlt: "Youg african man and redhead man making exercises in gym"
            },
            {
              name: "Katie Reid",
              role: "Restorative Guide",
              imageSrc: "https://img.b2bpic.net/free-photo/people-enjoying-yoga-retreat_23-2149401396.jpg",
              imageAlt: "People enjoying yoga retreat"
            },
            {
              name: "Rachel Barnes",
              role: "Mindfulness Guide",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-woman-yoga-mat_23-2148872470.jpg",
              imageAlt: "Full shot woman on yoga mat"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Lumi Yoga morning flow leaves me calm, clear, and energized for the day in Helsinki.",
              name: "Katie Reid",
              role: "Morning Flow Student"
            },
            {
              quote: "The restorative Yin sessions helped release deep office tension. Such a peaceful studio.",
              name: "Caleb Shaw",
              role: "Yin Yoga Student"
            },
            {
              quote: "The private classes provided personalized guidance that deepened my practice immensely.",
              name: "Rachel Barnes",
              role: "Private Class Client"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/happy-fitness-woman-looking-smilng_171337-8020.jpg"
          imageAlt="Happy fitness woman looking and smilng"
          ariaLabel="Student testimonials"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Before you arrive"
          script="Practical details"
          items={[
            {
              title: "What should I bring to class?",
              description: "Wear comfortable clothing you can move in easily. We supply mats, blocks, straps, and bolsters at our Helsinki studio."
            },
            {
              title: "Are classes suitable for beginners?",
              description: "Yes, all our morning flows and restorative Yin classes include modifications for every experience level."
            },
            {
              title: "Where is the studio located?",
              description: "We are located at Aleksanterinkatu 15 in central Helsinki, easily reachable by tram and metro."
            },
            {
              title: "How do private sessions work?",
              description: "Private yoga classes are tailored to your personal goals and scheduled at a time that works best for you."
            }
          ]}
          cta={{
            text: "Have more questions",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Get in touch"
          script="Contact"
          options={[
            "Morning flow inquiry",
            "Yin yoga inquiry",
            "Private classes",
            "General questions"
          ]}
          submitText="Send message"
          labels={{
            name: "Name",
            email: "Email",
            enquiry: "Topic",
            message: "Message",
            sending: "Sending...",
            sent: "Sent",
            error: "Could not send, please try again",
            thanks: "Thank you, we will reply to your email soon."
          }}
        />
      </div>
    </>
  );
}
