import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "mitsetra@gmail.com",
      href: "mailto:mitsetra@gmail.com"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Téléphone",
      value: "+261 33 25 71 300",
      href: "tel:+261332571300"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Localisation",
      value: "Antananarivo, Fianarantsoa, Madagascar",
      href: null
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      title: "LinkedIn",
      value: "Fandresena Michael Tserika",
      href: "https://www.linkedin.com/in/fandresena-michael-tserika-38391b27b"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-900 relative overflow-hidden perspective-2000">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/20 to-amber-900/20"></div>
      <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-morphing3D floating-element"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl animate-float3D floating-element"></div>
      <div className="absolute top-1/2 right-10 w-32 h-32 bg-blue-400/5 rounded-lg blur-2xl animate-cube3D floating-element"></div>
      
      {/* Matrix Rain Effect */}
      <div className="matrix-rain">
        <div className="matrix-char" style={{ left: '10%', animationDelay: '0s' }}>0</div>
        <div className="matrix-char" style={{ left: '20%', animationDelay: '0.5s' }}>1</div>
        <div className="matrix-char" style={{ left: '30%', animationDelay: '1s' }}>0</div>
        <div className="matrix-char" style={{ left: '40%', animationDelay: '1.5s' }}>1</div>
        <div className="matrix-char" style={{ left: '50%', animationDelay: '2s' }}>0</div>
        <div className="matrix-char" style={{ left: '60%', animationDelay: '2.5s' }}>1</div>
        <div className="matrix-char" style={{ left: '70%', animationDelay: '3s' }}>0</div>
        <div className="matrix-char" style={{ left: '80%', animationDelay: '3.5s' }}>1</div>
        <div className="matrix-char" style={{ left: '90%', animationDelay: '4s' }}>0</div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transform-3d">
        <div className="text-center mb-16 animate-tiltIn3D">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-3d neon-glow">
            Restons en <span className="text-blue-400">Contact</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-amber-400 mx-auto mb-8 rounded-full holographic"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Prêt à collaborer sur votre prochain projet ? Contactez-moi !
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="animate-slideIn3D">
            <h3 className="text-2xl font-bold text-white mb-8">Informations de Contact</h3>
            <div className="space-y-6 stagger-3d">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 glass card-3d hover-tilt-3d"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white icon-3d shape-3d holographic">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 font-medium">{info.title}</div>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-white hover:text-blue-400 transition-colors interactive-3d"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-white">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-blue-600/20 to-amber-500/20 rounded-xl border border-white/10 glass hover-lift-3d card-stack-3d">
              <h4 className="text-lg font-bold text-white mb-4">Disponibilité</h4>
              <p className="text-slate-300">
                Actuellement disponible pour des projets freelance et opportunités à temps plein. 
                Réponse garantie sous 24 heures.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slideInRight3D">
            <h3 className="text-2xl font-bold text-white mb-8">Envoyez-moi un Message</h3>
            
            {isSubmitted && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center gap-3 animate-bounceIn3D glass">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">Message envoyé avec succès !</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 stagger-3d">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white/10 glass hover-tilt-3d interactive-3d"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white/10 glass hover-tilt-3d interactive-3d"
                    placeholder="votre.email@exemple.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Sujet
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white/10 glass hover-tilt-3d interactive-3d"
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white/10 glass hover-tilt-3d interactive-3d resize-none"
                  placeholder="Décrivez votre projet ou votre message..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-lg btn-3d interactive-3d holographic"
              >
                <Send size={20} />
                Envoyer le Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;