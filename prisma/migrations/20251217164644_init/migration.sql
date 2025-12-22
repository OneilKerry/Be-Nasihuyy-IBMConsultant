-- CreateTable
CREATE TABLE "CategoryBMI" (
    "id" SERIAL NOT NULL,
    "code" TEXT,
    "label" TEXT NOT NULL,
    "min_bmi" DOUBLE PRECISION,
    "max_bmi" DOUBLE PRECISION,
    "description" TEXT,

    CONSTRAINT "CategoryBMI_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "categoryBmiId" INTEGER NOT NULL,

    CONSTRAINT "Recommendation_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_categoryBmiId_fkey" FOREIGN KEY ("categoryBmiId") REFERENCES "CategoryBMI"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
