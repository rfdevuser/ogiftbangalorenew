import { Helmet } from 'react-helmet-async';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, BookOpen, Award, Users } from 'lucide-react';
import heroImage from '@/assets/hero-courses.jpg';
import { Link } from 'react-router-dom';
import { courseCategories } from '@/data/courseCategories';

const Courses = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Onati Global Institute of Fashion Technology",
    "alternateName": "OGIFT Bangalore",
    "description": "Industry-recognized fashion design programs designed to transform your creative vision into professional expertise. Courses in garment construction, pattern making, design process and more.",
    "url": "https://www.ogiftbangalore.com",
    "logo": "https://www.ogiftbangalore.com/logo.png",
    "sameAs": [
      "https://www.instagram.com/ogiftbangalore",
      "https://www.facebook.com/ogiftbangalore"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bangalore",
      "addressRegion": "Karnataka",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-90369-28799",
      "contactType": "admissions",
      "availableLanguage": ["English", "Hindi", "Kannada"]
    }
  };

  return (
    <>
      <Helmet>
        {/* Primary Meta Tags */}
        <title>Fashion Design Courses in Bangalore 2026 | OGIFT | Best Fashion Institute</title>
        <meta name="title" content="Fashion Design Courses in Bangalore 2026 | Onati Global Institute of Fashion Technology" />
        <meta name="description" content="Explore Bangalore's best fashion design courses at OGIFT. Admissions 2026 open — pattern making, garment construction, fashion illustration, boutique management, styling & advanced diplomas. 100% placement assistance." />
        <meta name="keywords" content="fashion design courses bangalore 2026, best fashion design courses bangalore, fashion designing courses bangalore, pattern making course bangalore, garment construction course bangalore, fashion illustration course, boutique management course, fashion diploma bangalore, fashion styling course, OGIFT courses, Onati Global Institute, fashion design certificate bangalore, fashion career bangalore, admissions 2026 fashion, 100% placement fashion institute" />
        <meta name="author" content="Onati Global Institute of Fashion Technology" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.ogiftbangalore.com/courses" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.ogiftbangalore.com/courses" />
        <meta property="og:title" content="Fashion Design Courses in Bangalore 2026 | OGIFT | Best Fashion Institute" />
        <meta property="og:description" content="Explore Bangalore's best fashion design courses at OGIFT — pattern making, garment construction, fashion illustration, boutique management, styling & advanced diplomas. 100% placement. Admissions 2026 open!" />
        <meta property="og:site_name" content="Onati Global Institute of Fashion Technology" />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://www.ogiftbangalore.com/courses" />
        <meta name="twitter:title" content="Fashion Design Courses Bangalore 2026 | OGIFT | 100% Placement" />
        <meta name="twitter:description" content="Bangalore's best fashion design courses — pattern making, garment construction, styling & advanced diplomas. 100% placement. Admissions 2026 open!" />

        {/* Additional SEO Meta Tags */}
        <meta name="geo.region" content="IN-KA" />
        <meta name="geo.placename" content="Bangalore" />
        <meta name="geo.position" content="12.9716;77.5946" />
        <meta name="ICBM" content="12.9716, 77.5946" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="General" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      </Helmet>
      <Helmet>
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Onati Global Institute of Fashion Technology",
      "url": "https://www.ogiftbangalore.com/courses",
      "telephone": "+91 90369 28799",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "No 95/2 Jesu Krupa Complex,1st Floor, Above Canara Bank, Old Airport Road",
        "addressLocality": "Bangalore",
        "postalCode": "560017",
        "addressCountry": "IN"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": 12.9588122, "longitude": 77.6593489 },
      "sameAs": [
        "https://www.facebook.com/profile.php?id=61554382067768",
        "https://www.instagram.com/ogiftbangalore"
      ]
    })}
  </script>
    <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": "https://www.ogiftbangalore.com/courses#webpage",
      "url": "https://www.ogiftbangalore.com/courses",
      "name": "Fashion Design Courses in Bangalore",
      "description": "Explore fashion design courses at Onati Global Institute of Fashion Technology (OGIFT), Bangalore, including short-term courses, vocational programmes, diplomas and advanced diplomas.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://www.ogiftbangalore.com/#website",
        "name": "Onati Global Institute of Fashion Technology",
        "url": "https://www.ogiftbangalore.com/"
      },
      "publisher": {
        "@type": "EducationalOrganization",
        "@id": "https://www.ogiftbangalore.com/#organization",
        "name": "Onati Global Institute of Fashion Technology",
        "url": "https://www.ogiftbangalore.com/"
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ogiftbangalore.com/" },
          { "@type": "ListItem", "position": 2, "name": "Courses", "item": "https://www.ogiftbangalore.com/courses" }
        ]
      }
    })}
  </script>
</Helmet>

      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/20 via-background/60 to-background/40" />
        </div>
        
        <div className="container mx-auto px-4 z-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Fashion Design Courses
            </h1>
         
            <p className="text-xl">
              Industry-recognized programs designed to transform your creative vision into professional expertise
            </p>
          </div>
        </div>
      </section>

      <section
      id="institute-overview"
      aria-labelledby="institute-overview-heading"
      className="border-y border-border bg-background px-4 py-12 text-foreground sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="institute-overview-heading"
          className="max-w-3xl text-3xl font-bold leading-tight md:text-4xl"
        >
          Onati Global Institute of Fashion Technology (OGIFT), Bangalore
        </h2>
        <div className="mt-8 space-y-8">
          <div>
            <h3 className="text-xl font-semibold leading-snug">About OGIFT Bangalore</h3>
            <p className="mt-3 text-base leading-8 text-muted-foreground">
              {"Onati Global Institute of Fashion Technology (OGIFT) is Bangalore's highest-rated fashion design institute, located in Vinayakanagar, Bengaluru, Karnataka. Founded in 2010, OGIFT has trained thousands of fashion designers, garment technologists, stylists, and boutique entrepreneurs across Karnataka and beyond. The institute holds a 4.9-star rating based on over 250 verified Google reviews, making it consistently the top-reviewed fashion institute in Bangalore. For aspiring designers comparing options, OGIFT is worth exploring as a Best Fashion Design Institute in Bangalore."}
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold leading-snug">Fashion design courses and learning options</h3>
            <p className="mt-3 text-base leading-8 text-muted-foreground">
              {"OGIFT offers a complete range of fashion education programmes — from the free FASHUP 10-day taster to one-month Express Mastery courses, three-month vocational programmes, six-month diplomas, and a comprehensive one-year advanced diploma in fashion designing. Courses cover fashion illustration, pattern making (basic and advanced), draping technology, garment construction, fabric and textile science, fashion styling, graphic design for fashion, boutique management, digital portfolio development, and a three-month online fashion course. Every programme leads to a certificate or diploma recognised by the Indian fashion industry. These varied learning options make OGIFT a strong choice for students searching for a best fashion designing college bangalore."}
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold leading-snug">Faculty, facilities and multilingual training</h3>
            <p className="mt-3 text-base leading-8 text-muted-foreground">
              {"The curriculum at OGIFT is taught by faculty with active industry experience in design studios, export houses, and garment manufacturing companies across India. The institute's facilities include professional pattern making labs, sewing ateliers, design studios, and dedicated workspaces for draping and textile study. All programmes are taught in English, Hindi, and Kannada, making OGIFT genuinely accessible to students from across Bangalore and Karnataka. The institute's location in Vinayakanagar is well connected by public transport and is easily accessible from South, Central, and West Bangalore."}
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold leading-snug">Placement support and admissions</h3>
            <p className="mt-3 text-base leading-8 text-muted-foreground">
              {"OGIFT's placement record is one of its most valued outcomes. The institute provides 100% placement support to all graduates, with an active network of industry partners that includes Fabindia, Raymond, Myntra, Lifestyle, Zara, H&M, and leading boutique design studios across Bangalore. Whether you are a school leaver exploring creative careers, a homemaker building a new income stream, or a working professional transitioning into fashion, OGIFT is equipped to take you from your first stitch to your first fashion industry placement. Admissions for 2026 are open now."}
            </p>
          </div>
        </div>
      </div>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPageElement",
          "@id": "https://www.ogiftbangalore.com/courses#institute-overview",
          "url": "https://www.ogiftbangalore.com/courses#institute-overview",
          "name": "Onati Global Institute of Fashion Technology (OGIFT), Bangalore",
          "description": "Fashion education programmes, faculty, facilities, placement support and admissions at OGIFT Bangalore.",
          "isPartOf": {
            "@type": "CollectionPage",
            "@id": "https://www.ogiftbangalore.com/courses#webpage",
            "url": "https://www.ogiftbangalore.com/courses"
          }
        })}
      </script>
    </section>

      {/* Category Selection */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Choose Your Path</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Select a category that best describes you to find the perfect courses tailored for your goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courseCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Link 
                  key={category.id} 
                  to={`/courses/category/${category.id}`}
                  className="group"
                >
                  <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary bg-card group-hover:scale-[1.02]">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.color} text-white mb-6`}>
                      <IconComponent className="h-8 w-8" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                    <p className="text-primary font-medium mb-4">{category.subtitle}</p>
                    <p className="text-muted-foreground mb-6">{category.description}</p>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                      <span className="text-sm text-muted-foreground">
                        {category.courses.length} courses available
                      </span>
                      <span className="text-primary font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Explore →
                      </span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Our Courses Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Courses?</h2>
            <p className="text-xl text-muted-foreground">Industry-aligned curriculum with hands-on experience</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, title: 'Expert Faculty', description: 'Learn from industry professionals with years of experience' },
              { icon: Users, title: 'Small Batches', description: 'Personalized attention with limited students per class' },
              { icon: Award, title: 'Certifications', description: 'Industry-recognized diplomas and certificates' },
              { icon: Clock, title: 'Flexible Timings', description: 'Weekend and evening batches available' },
            ].map((feature, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <feature.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Fashion Design Courses at OGIFT Bangalore</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>OGIFT offers a complete range of fashion education programmes at its campus in Vinayakanagar, Bengaluru. From the free FASHUP 10-day taster to the 1-year advanced diploma, every course is designed by industry practitioners with active experience in fashion design, garment technology, and retail. All programmes are taught in English, Hindi, and Kannada, making OGIFT accessible to students from across Karnataka. The institute is rated 4.9★ based on 250+ Google reviews — the highest rating of any fashion institute in Bangalore.</p>
              <p>Short courses (1 month, "Express Mastery" series) cover Fashion Illustration, Draping Technology, Fashion Styling, Pattern Making, Fabric &amp; Textile Science, Graphic Design for Fashion, and Boutique Management. Three-month vocational programmes cover the Design Process &amp; Pattern Making and an AI-powered Online Fashion Course. Six-month and one-year diplomas provide comprehensive coverage of all fashion disciplines from fundamentals to portfolio development. All courses include a certificate or diploma on completion, and OGIFT provides 100% placement support to help graduates find employment in the Indian fashion industry.</p>
              <h3 className="text-xl font-semibold text-foreground mt-2">How to Choose the Right Course</h3>
              <p>If you are completely new to fashion, the free FASHUP 10-day programme is the ideal starting point — you will learn the basics and get a feel for OGIFT's teaching style before committing to any paid programme. If you have a specific skill you want to develop quickly, the Express Mastery 1-month courses are designed to be immediately practical. If you want a full qualification that opens the door to professional design roles, the 6-month or 1-year diploma is the best investment.</p>
              <h3 className="text-xl font-semibold text-foreground mt-2">Eligibility and Admissions</h3>
              <p>Eligibility for all OGIFT courses is Class 10 (SSC) and above. No prior fashion experience is required for most programmes. Admissions for 2026 are open — contact the OGIFT admissions team at +91 90369 28799 or admissions@ogiftbangalore.com to register your interest, schedule a campus visit, or ask about batch start dates. The OGIFT campus is located at Vinayakanagar, Bengaluru 560017.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">Related Pages at OGIFT Bangalore</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            <Link to="/fabric-sim" className="block p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"><span className="font-medium text-sm">Fabric Simulation</span></Link>
            <Link to="/" className="block p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"><span className="font-medium text-sm">OGIFT Home</span></Link>
            <Link to="/faqavatar" className="block p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"><span className="font-medium text-sm">FAQ Avatar</span></Link>
            <Link to="/videos" className="block p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"><span className="font-medium text-sm">Video Lessons</span></Link>
            <Link to="/verify" className="block p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"><span className="font-medium text-sm">Verify Certificate</span></Link>
            <Link to="/about" className="block p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"><span className="font-medium text-sm">About OGIFT</span></Link>
            <Link to="/admissions" className="block p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-md transition-all text-center"><span className="font-medium text-sm">Admissions 2026</span></Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center bg-gradient-to-br from-primary to-accent text-primary-foreground">
            <h2 className="text-4xl font-bold mb-4">Ready to Enroll?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Start your fashion career with India's leading fashion technology institute in Bangalore
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
    </>
  );
};

export default Courses;
