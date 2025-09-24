'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Checkbox } from './ui/checkbox'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { BookOpen, Clock, Users, Target, CheckCircle, Download, Share } from 'lucide-react'

interface LessonPlan {
  topic: string
  gradeLevel: string
  objectives: string[]
  activities: Array<{
    name: string
    duration: string
    description: string
    accommodations: string[]
  }>
  assessments: Array<{
    type: string
    description: string
  }>
  materials: string[]
}

const accommodationPresets = [
  { id: 'adhd', label: 'ADHD Support', description: 'Movement breaks, clear instructions, visual cues' },
  { id: 'dyslexia', label: 'Dyslexia Support', description: 'Audio support, larger fonts, simplified text' },
  { id: 'ell', label: 'English Language Learners', description: 'Visual aids, vocabulary support, peer translation' },
  { id: 'autism', label: 'Autism Support', description: 'Structured routines, sensory considerations, clear expectations' },
  { id: 'gifted', label: 'Gifted & Talented', description: 'Extension activities, independent projects, advanced materials' }
]

const gradeLevels = [
  'Pre-K', 'Kindergarten', '1st Grade', '2nd Grade', '3rd Grade', '4th Grade', '5th Grade',
  '6th Grade', '7th Grade', '8th Grade', '9th Grade', '10th Grade', '11th Grade', '12th Grade'
]

export default function LessonGenerator() {
  const [topic, setTopic] = useState('')
  const [gradeLevel, setGradeLevel] = useState('')
  const [selectedAccommodations, setSelectedAccommodations] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [lessonPlan, setLessonPlan] = useState<LessonPlan | null>(null)

  const handleAccommodationChange = (accommodationId: string, checked: boolean) => {
    if (checked) {
      setSelectedAccommodations([...selectedAccommodations, accommodationId])
    } else {
      setSelectedAccommodations(selectedAccommodations.filter(id => id !== accommodationId))
    }
  }

  const generateLessonPlan = async () => {
    if (!topic || !gradeLevel) return
    
    setIsGenerating(true)
    
    // Simulate AI generation with realistic data
    setTimeout(() => {
      const mockLessonPlan: LessonPlan = {
        topic,
        gradeLevel,
        objectives: [
          `Students will understand the key concepts of ${topic}`,
          `Students will be able to apply ${topic} knowledge in practical scenarios`,
          `Students will demonstrate comprehension through various assessment methods`
        ],
        activities: [
          {
            name: 'Introduction & Hook',
            duration: '10 minutes',
            description: `Engage students with an interactive introduction to ${topic} using multimedia resources and real-world examples.`,
            accommodations: selectedAccommodations.includes('adhd') ? ['Movement break', 'Visual cues'] : []
          },
          {
            name: 'Main Instruction',
            duration: '20 minutes',
            description: `Direct instruction on ${topic} with guided practice and student interaction.`,
            accommodations: selectedAccommodations.includes('ell') ? ['Visual aids', 'Vocabulary support'] : []
          },
          {
            name: 'Collaborative Activity',
            duration: '15 minutes',
            description: `Students work in pairs or small groups to explore ${topic} through hands-on activities.`,
            accommodations: selectedAccommodations.includes('autism') ? ['Clear group roles', 'Structured guidelines'] : []
          },
          {
            name: 'Wrap-up & Assessment',
            duration: '10 minutes',
            description: `Review key concepts and conduct formative assessment of student understanding.`,
            accommodations: selectedAccommodations.includes('dyslexia') ? ['Audio instructions', 'Extended time'] : []
          }
        ],
        assessments: [
          {
            type: 'Formative',
            description: 'Exit ticket with 3 key questions about today\'s lesson'
          },
          {
            type: 'Summative',
            description: 'Project-based assessment demonstrating understanding of core concepts'
          }
        ],
        materials: [
          'Whiteboard/Smartboard',
          'Student handouts',
          'Multimedia resources',
          'Assessment rubric',
          ...(selectedAccommodations.includes('dyslexia') ? ['Audio recording device', 'Large print materials'] : []),
          ...(selectedAccommodations.includes('ell') ? ['Visual vocabulary cards', 'Translation tools'] : [])
        ]
      }
      
      setLessonPlan(mockLessonPlan)
      setIsGenerating(false)
    }, 2000)
  }

  const exportToGoogleClassroom = () => {
    // This would integrate with Google Classroom API
    alert('Lesson plan exported to Google Classroom! (Demo functionality)')
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8 bg-white">
      {/* Generator Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            AI Lesson Plan Generator
          </CardTitle>
          <CardDescription>
            Create customized lesson plans with built-in accommodations for diverse learners
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="topic">Lesson Topic</Label>
              <Input
                id="topic"
                placeholder="e.g., Photosynthesis, American Revolution, Fractions"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="grade">Grade Level</Label>
              <Select value={gradeLevel} onValueChange={setGradeLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select grade level" />
                </SelectTrigger>
                <SelectContent>
                  {gradeLevels.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <Label>Learning Accommodations</Label>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {accommodationPresets.map((preset) => (
                <div key={preset.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                  <Checkbox
                    id={preset.id}
                    checked={selectedAccommodations.includes(preset.id)}
                    onCheckedChange={(checked) => handleAccommodationChange(preset.id, checked as boolean)}
                  />
                  <div className="space-y-1">
                    <Label htmlFor={preset.id} className="text-sm font-medium cursor-pointer">
                      {preset.label}
                    </Label>
                    <p className="text-xs text-gray-600">{preset.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button 
            onClick={generateLessonPlan}
            disabled={!topic || !gradeLevel || isGenerating}
            className="w-full md:w-auto"
            size="lg"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Generating Lesson Plan...
              </>
            ) : (
              'Generate Lesson Plan'
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Lesson Plan */}
      {lessonPlan && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Generated Lesson Plan: {lessonPlan.topic}</CardTitle>
              <CardDescription>Grade Level: {lessonPlan.gradeLevel}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              <Button onClick={exportToGoogleClassroom} size="sm">
                <Share className="w-4 h-4 mr-2" />
                Export to Classroom
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="objectives" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="objectives" className="flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  Objectives
                </TabsTrigger>
                <TabsTrigger value="activities" className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  Activities
                </TabsTrigger>
                <TabsTrigger value="assessments" className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Assessments
                </TabsTrigger>
                <TabsTrigger value="materials" className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  Materials
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="objectives" className="space-y-4">
                <h3 className="text-lg font-semibold">Learning Objectives</h3>
                <ul className="space-y-2">
                  {lessonPlan.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              
              <TabsContent value="activities" className="space-y-4">
                <h3 className="text-lg font-semibold">Lesson Activities</h3>
                <div className="space-y-4">
                  {lessonPlan.activities.map((activity, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{activity.name}</h4>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          {activity.duration}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">{activity.description}</p>
                      {activity.accommodations.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm font-medium text-blue-700 mb-1">Accommodations:</p>
                          <div className="flex flex-wrap gap-1">
                            {activity.accommodations.map((accommodation, i) => (
                              <span key={i} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                {accommodation}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="assessments" className="space-y-4">
                <h3 className="text-lg font-semibold">Assessment Methods</h3>
                <div className="space-y-3">
                  {lessonPlan.assessments.map((assessment, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h4 className="font-medium text-blue-700 mb-1">{assessment.type} Assessment</h4>
                      <p className="text-gray-700">{assessment.description}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="materials" className="space-y-4">
                <h3 className="text-lg font-semibold">Required Materials</h3>
                <ul className="grid md:grid-cols-2 gap-2">
                  {lessonPlan.materials.map((material, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>{material}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  )
}