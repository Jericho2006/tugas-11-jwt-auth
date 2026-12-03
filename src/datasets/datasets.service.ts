import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

export interface Dataset {
  id: string;
  title: string;
  ownerId: string;
}

@Injectable()
export class DatasetsService {
  private datasets: Dataset[] = [];

  create(title: string, ownerId: string): Dataset {
    const dataset: Dataset = {
      id: String(this.datasets.length + 1),
      title,
      ownerId,
    };
    this.datasets.push(dataset);
    return dataset;
  }

  findAll(): Dataset[] {
    return this.datasets;
  }

  findOneByOwner(id: string, requesterId: string): Dataset {
    const dataset = this.datasets.find((d) => d.id === id);
    if (!dataset) {
      throw new NotFoundException(`Dataset #${id} tidak ditemukan`);
    }
    if (dataset.ownerId !== requesterId) {
      throw new ForbiddenException('Akses ditolak: Anda bukan pemilik dataset ini');
    }
    return dataset;
  }
}