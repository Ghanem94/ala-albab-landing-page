import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET - Fetch last 10 reviews
export async function GET() {
    try {
        const reviews = await prisma.review.findMany({
            orderBy: {
                createdAt: 'desc',
            },
            take: 10,
        });

        return NextResponse.json(reviews);
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return NextResponse.json(
            { error: 'Failed to fetch reviews' },
            { status: 500 }
        );
    }
}

// POST - Submit a new review
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { customerName, rating, comment, location } = body;

        // Validation
        if (!customerName || !rating || !comment) {
            return NextResponse.json(
                { error: 'Missing required fields: customerName, rating, and comment are required' },
                { status: 400 }
            );
        }

        if (rating < 1 || rating > 5) {
            return NextResponse.json(
                { error: 'Rating must be between 1 and 5' },
                { status: 400 }
            );
        }

        // Create review
        const review = await prisma.review.create({
            data: {
                customerName,
                rating: typeof rating === 'number' ? rating : parseInt(rating, 10),
                comment,
                location: location || null,
            },
        });

        return NextResponse.json(review, { status: 201 });
    } catch (error) {
        console.error('Error creating review:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json(
            { error: 'Failed to create review', details: errorMessage },
            { status: 500 }
        );
    }
}
