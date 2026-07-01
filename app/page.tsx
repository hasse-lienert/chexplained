"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Moon, Sun, RefreshCw, Flag, Mountain } from "lucide-react"
import { swissFacts } from "@/lib/swiss-facts"

export default function SwissFactsWebsite() {
  const [currentFacts, setCurrentFacts] = useState<(typeof swissFacts)[0][]>([])
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [currentDate, setCurrentDate] = useState("")

  // Get daily facts based on current date
  const getDailyFacts = () => {
    const today = new Date()
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000)

    // Use day of year as seed for consistent daily selection
    const seed = dayOfYear % swissFacts.length
    const facts = []

    // Select 3 facts starting from the seed position
    for (let i = 0; i < 3; i++) {
      facts.push(swissFacts[(seed + i) % swissFacts.length])
    }

    return facts
  }

  // Get 3 random facts for the "new facts" button
  const getRandomFacts = () => {
    const shuffled = [...swissFacts].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3)
  }

  useEffect(() => {
    // Set initial facts and date
    setCurrentFacts(getDailyFacts())
    setCurrentDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    )

    // Apply dark mode preference
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setIsDarkMode(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle("dark")
    localStorage.setItem("theme", !isDarkMode ? "dark" : "light")
  }

  const handleNewFacts = () => {
    setCurrentFacts(getRandomFacts())
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-red-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Flag className="h-8 w-8 text-red-600" />
                <Mountain className="h-4 w-4 text-gray-600 absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Swiss Facts Daily</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Discover Switzerland, one fact at a time</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={toggleDarkMode}
                className="border-red-200 hover:bg-red-50 dark:border-gray-600 dark:hover:bg-gray-700 bg-transparent"
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Date Display */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-full px-6 py-3 shadow-sm border border-red-100 dark:border-gray-700">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
            <span className="text-lg font-medium text-gray-700 dark:text-gray-300">{currentDate}</span>
          </div>
        </div>

        {/* Facts Grid */}
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1 max-w-4xl mx-auto mb-8">
          {currentFacts.map((fact, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-red-100 dark:border-gray-700 bg-white dark:bg-gray-800"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
                    <span className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span>{fact.category}</span>
                  </CardTitle>
                  <Badge
                    variant="outline"
                    className="text-xs border-red-200 text-red-700 dark:border-gray-600 dark:text-gray-300"
                  >
                    {fact.source}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">{fact.fact}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* New Facts Button */}
        <div className="text-center mb-12">
          <Button
            onClick={handleNewFacts}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Tell me 3 new facts!
          </Button>
        </div>

        {/* Swiss Design Elements */}
        <div className="flex justify-center space-x-8 mb-8 opacity-20">
          <Mountain className="h-12 w-12 text-gray-400" />
          <Flag className="h-12 w-12 text-red-400" />
          <Mountain className="h-12 w-12 text-gray-400" />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-red-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Facts sourced from: <span className="font-medium">The Swiss Confederation – a brief guide (2025)</span>
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
              Published by the Federal Chancellery of Switzerland
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
