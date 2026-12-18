import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { Music, Heart, Users, Zap } from "lucide-react"
import { Twitter, Instagram, Facebook, Github } from "lucide-react-0.487.0"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { useI18n } from "../i18n/I18nProvider"

const features = [
  {
    icon: Music,
    titleKey: "about.featureLibraryTitle",
    descriptionKey: "about.featureLibraryDesc",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Heart,
    titleKey: "about.featurePersonalizedTitle",
    descriptionKey: "about.featurePersonalizedDesc",
    gradient: "from-pink-500 to-cyan-500",
  },
  {
    icon: Users,
    titleKey: "about.featureSocialTitle",
    descriptionKey: "about.featureSocialDesc",
    gradient: "from-cyan-500 to-purple-500",
  },
  {
    icon: Zap,
    titleKey: "about.featureQualityTitle",
    descriptionKey: "about.featureQualityDesc",
    gradient: "from-purple-600 to-pink-600",
  },
]

const socialLinks = [
  {
    icon: Twitter,
    labelKey: "about.socialTwitter",
    href: "https://twitter.com/",
    color: "hover:text-blue-400",
  },
  {
    icon: Instagram,
    labelKey: "about.socialInstagram",
    href: "https://instagram.com/",
    color: "hover:text-pink-400",
  },
  {
    icon: Facebook,
    labelKey: "about.socialFacebook",
    href: "https://facebook.com/",
    color: "hover:text-blue-500",
  },
  {
    icon: Github,
    labelKey: "about.socialGithub",
    href: "https://github.com/YYC-Cube",
    color: "hover:text-gray-300",
  },
]

export default function AboutPage() {
  const { t } = useI18n()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(139, 92, 246, 0.8), rgba(232, 121, 249, 0.6), rgba(6, 182, 212, 0.8)), url('https://images.unsplash.com/photo-1639323250828-8dc3d4386661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc1ODk2NTIwOXww&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [-20, 20, -20],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-20 left-20 w-16 h-16 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              y: [20, -20, 20],
              rotate: [0, -5, 5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              y: [-15, 15, -15],
              x: [-10, 10, -10],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-32 left-1/4 w-20 h-20 bg-gradient-to-r from-pink-500/30 to-cyan-500/30 rounded-full blur-xl"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-8 neon-glow-pink"
          >
            <Music className="w-12 h-12 text-white" aria-hidden="true" />
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-7xl font-bold text-white mb-6"
          >
            {t("about.heroTitle")}{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t("brand.name")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed"
          >
            {t("about.heroDescription")}
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl neon-glow-pink text-lg">
                {t("about.startJourney")}
              </Button>
            </Link>
            <Link to="/register">
              <Button
                variant="outline"
                className="border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 rounded-xl text-lg transition-all duration-300"
              >
                {t("about.joinCommunity")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              {t("about.missionTitle")}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t("about.missionBody")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.titleKey}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="glass-card border-purple-500/30 hover:neon-glow transition-all duration-300 h-full">
                    <CardContent className="p-6 text-center">
                      <div
                        className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 neon-glow`}
                      >
                        <Icon
                          className="w-8 h-8 text-white"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {t(feature.titleKey)}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {t(feature.descriptionKey)}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 glass-card border-y border-purple-500/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div>
              <motion.h3
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
              >
                50M+
              </motion.h3>
              <p className="text-gray-300">{t("about.statsUsers")}</p>
            </div>
            <div>
              <motion.h3
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2"
              >
                100M+
              </motion.h3>
              <p className="text-gray-300">{t("about.statsSongs")}</p>
            </div>
            <div>
              <motion.h3
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2"
              >
                1M+
              </motion.h3>
              <p className="text-gray-300">{t("about.statsArtists")}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center neon-glow-pink">
              <Music className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t("brand.name")}
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-300 mb-8"
          >
            {t("about.footerTagline")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center gap-6"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.labelKey}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(social.labelKey)}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-gray-400 ${social.color} transition-colors duration-300`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </motion.a>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 pt-8 border-t border-purple-500/30"
          >
            <p className="text-gray-400 text-sm">
              {t("about.copyright", { year: String(new Date().getFullYear()) })}
            </p>
          </motion.div>
        </div>
      </footer>
    </motion.div>
  )
}
